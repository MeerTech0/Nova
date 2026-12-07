import assert from 'node:assert/strict';
import test from 'node:test';

import {
    NOVA_EMOTE_STICKERS,
    resolveNovaEmoteSticker,
    splitTextByNovaEmoteTokens
} from '../src/nova-emote-stickers.js';

test('NOVA emote stickers replace common assistant emoji tokens', () => {
    const parts = splitTextByNovaEmoteTokens('你好呀😊我超喜欢这个方案💕');

    assert.deepEqual(
        parts.map((part) => part.type === 'sticker' ? `${part.type}:${part.sticker.id}` : `${part.type}:${part.text}`),
        [
            'text:你好呀',
            'sticker:happy',
            'text:我超喜欢这个方案',
            'sticker:love'
        ]
    );
    assert.equal(parts[1].sticker.asset.endsWith('/happy.png'), true);
    assert.equal(parts[3].sticker.asset.endsWith('/love.png'), true);
});

test('NOVA emote stickers prefer longest matching kaomoji tokens', () => {
    const parts = splitTextByNovaEmoteTokens('收到啦(*/ω＼*)');

    assert.equal(parts.length, 2);
    assert.equal(parts[1].type, 'sticker');
    assert.equal(parts[1].token, '(*/ω＼*)');
    assert.equal(parts[1].sticker.id, 'shy');
});

test('NOVA emote stickers cover common LLM emoji reactions', () => {
    const parts = splitTextByNovaEmoteTokens('太好了😂 这个思路很酷😎 我再想想🤔，晚点见👋');

    assert.deepEqual(
        parts.filter((part) => part.type === 'sticker').map((part) => part.sticker.id),
        ['laugh', 'cool', 'thinking', 'wave']
    );
});

test('NOVA emote stickers do not replace generic punctuation emphasis', () => {
    const parts = splitTextByNovaEmoteTokens('这个真的可以!! 也不是所有符号都要替换^^');

    assert.deepEqual(parts, [
        {
            type: 'text',
            text: '这个真的可以!! 也不是所有符号都要替换^^'
        }
    ]);
    assert.equal(resolveNovaEmoteSticker('!!'), null);
    assert.equal(resolveNovaEmoteSticker('^^'), null);
});

test('NOVA emote sticker manifest uses unique tokens and project PNG assets', () => {
    const allTokens = NOVA_EMOTE_STICKERS.flatMap((sticker) => sticker.tokens);
    assert.equal(new Set(allTokens).size, allTokens.length);
    assert.equal(NOVA_EMOTE_STICKERS.length, 30);
    for (const sticker of NOVA_EMOTE_STICKERS) {
        assert.match(sticker.asset, /^Resources\/Emotes\/nova\/.+\.png$/);
    }
});
