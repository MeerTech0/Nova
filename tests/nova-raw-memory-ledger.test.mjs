import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { NOVAMemoryRuntime } = require('../electron/nova-memory-store.cjs');
const { NOVARawMemoryLedger } = require('../electron/nova-raw-memory-ledger.cjs');
const { NOVARuntime } = require('../electron/nova-runtime.cjs');

test('NOVA raw memory ledger stores untruncated chat payloads outside long-term memory clear', async () => {
    const rootDir = await fs.mkdtemp(path.join(os.tmpdir(), 'nova-raw-memory-'));
    const workspaceRoot = path.join(rootDir, 'workspace');
    const ledger = new NOVARawMemoryLedger({
        rootDir: path.join(rootDir, 'raw-memory'),
        workspaceRoot
    });
    const memory = new NOVAMemoryRuntime({
        rootDir: path.join(rootDir, 'memory'),
        workspaceRoot
    });
    const longText = '完整原始记忆 '.repeat(600);

    const recorded = ledger.recordChatTurn({
        sessionId: 'raw-chat',
        source: 'test_llm',
        requestPayload: {
            messages: [{ role: 'user', content: longText }],
            apiKey: 'should-not-be-written'
        },
        enrichedPayload: {
            messages: [
                { role: 'system', content: 'memory context' },
                { role: 'user', content: longText }
            ]
        },
        result: {
            content: `收到：${longText}`,
            totalTokens: 123
        },
        durationMs: 42
    });

    assert.equal(recorded.ok, true);
    const replay = ledger.replay({ sessionId: 'raw-chat', limit: 10 });
    assert.equal(replay.ok, true);
    assert.equal(replay.entries.length, 1);
    assert.equal(replay.entries[0].payload.requestPayload.messages[0].content, longText);
    assert.equal(replay.entries[0].payload.enrichedPayload.messages[1].content, longText);
    assert.equal(replay.entries[0].payload.requestPayload.apiKey, '__REDACTED__');
    assert.equal(replay.entries[0].payload.result.totalTokens, 123);

    memory.recordTurn({
        sessionId: 'raw-chat',
        userMessage: longText,
        assistantMessage: 'ack',
        source: 'test'
    });
    assert.equal(memory.getStatus().eventCount, 1);
    memory.clearMemory();
    assert.equal(memory.getStatus().eventCount, 0);
    assert.equal(ledger.replay({ sessionId: 'raw-chat', limit: 10 }).entries.length, 1);
});

test('NOVA runtime mirrors transcript items into raw memory ledger', async () => {
    const rootDir = await fs.mkdtemp(path.join(os.tmpdir(), 'nova-raw-runtime-'));
    const ledger = new NOVARawMemoryLedger({
        rootDir: path.join(rootDir, 'raw-memory'),
        workspaceRoot: rootDir
    });
    const runtime = new NOVARuntime({
        auditDir: path.join(rootDir, 'audit'),
        workspaceRoot: rootDir,
        projectRoot: rootDir,
        rawMemoryLedger: ledger,
        builtinMcpServers: false,
        disableBuiltinNovaResearchMcp: true
    });

    await runtime.startRun({
        runId: 'raw-run-1',
        sessionId: 'raw-session',
        message: 'run this task',
        planner: 'test',
        mode: 'task',
        intent: 'raw_memory_test'
    });
    await runtime.appendItem('raw-run-1', {
        type: 'tool.result',
        sessionId: 'raw-session',
        payload: {
            tool: 'exec',
            stdout: '完整工具输出 '.repeat(300)
        }
    });

    const replay = ledger.replay({ runId: 'raw-run-1', limit: 10 });
    assert.equal(replay.ok, true);
    assert.ok(replay.entries.length >= 3);
    assert.ok(replay.entries.every((entry) => entry.type === 'agent.transcript.item'));
    assert.ok(replay.entries.some((entry) => entry.payload.payload?.stdout?.includes('完整工具输出')));
});

test('NOVA raw memory ledger can replay from the oldest matching entries for curator cursors', async () => {
    const rootDir = await fs.mkdtemp(path.join(os.tmpdir(), 'nova-raw-order-'));
    const ledger = new NOVARawMemoryLedger({
        rootDir: path.join(rootDir, 'raw-memory'),
        workspaceRoot: rootDir
    });

    for (const index of [1, 2, 3]) {
        ledger.appendEntry({
            id: `raw-${index}`,
            iso: `2026-06-29T10:00:0${index}.000Z`,
            type: 'chat.llm_turn',
            source: 'test',
            sessionId: 'main',
            payload: {
                requestPayload: {
                    memoryUserMessage: `message ${index}`
                }
            }
        });
    }

    const latest = ledger.replay({ limit: 2 });
    assert.deepEqual(latest.entries.map((entry) => entry.id), ['raw-2', 'raw-3']);
    assert.equal(latest.tail, true);

    const oldest = ledger.replay({ limit: 2, tail: false });
    assert.deepEqual(oldest.entries.map((entry) => entry.id), ['raw-1', 'raw-2']);
    assert.equal(oldest.tail, false);

    const afterSecond = ledger.replay({
        since: '2026-06-29T10:00:02.000Z',
        sinceExclusive: true,
        limit: 2,
        tail: false
    });
    assert.deepEqual(afterSecond.entries.map((entry) => entry.id), ['raw-3']);
});
