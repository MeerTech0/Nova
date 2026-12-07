const { contextBridge, ipcRenderer, webUtils } = require('electron');

function getCurrentPageName() {
    try {
        return String(window.location?.pathname || '').split('/').pop() || '';
    } catch {
        return '';
    }
}

const currentPageName = getCurrentPageName();
const shouldLoadPreferencesSynchronously = !new Set([
    'control.html',
    'agent-lab.html'
]).has(currentPageName);
const initialPreferences = shouldLoadPreferencesSynchronously
    ? ipcRenderer.sendSync('nova:get-preferences-sync')
    : {};

function createResourceUrl(relativePath = '') {
    const cleanPath = String(relativePath || '')
        .replace(/\\/g, '/')
        .replace(/^\/+/, '')
        .split('/')
        .filter(Boolean)
        .map((segment) => encodeURIComponent(segment))
        .join('/');
    return `nova-resource:///${cleanPath}`;
}

contextBridge.exposeInMainWorld('novaDesktop', {
    platform: 'electron',
    preferences: initialPreferences,
    resourceUrl: createResourceUrl,
    versions: {
        chrome: process.versions.chrome,
        electron: process.versions.electron,
        node: process.versions.node
    },
    getControlPanelState: () => ipcRenderer.invoke('nova:get-control-panel-state'),
    getPreferences: () => ipcRenderer.invoke('nova:get-preferences'),
    savePreferences: (payload) => ipcRenderer.invoke('nova:save-preferences', payload),
    restoreDefaultPreferences: () => ipcRenderer.invoke('nova:restore-default-preferences'),
    chooseNOVAStateDir: () => ipcRenderer.invoke('nova:choose-nova-state-dir'),
    toggleChatWindow: () => ipcRenderer.invoke('nova:toggle-chat-window'),
    showChatWindow: () => ipcRenderer.invoke('nova:show-chat-window'),
    hideChatWindow: () => ipcRenderer.invoke('nova:hide-chat-window'),
    showControlPanel: () => ipcRenderer.invoke('nova:show-control-panel'),
    showAgentLab: () => ipcRenderer.invoke('nova:show-agent-lab'),
    showControlMenu: () => ipcRenderer.invoke('nova:show-control-menu'),
    showTextEditMenu: (payload) => ipcRenderer.invoke('nova:show-text-edit-menu', payload || {}),
    minimizeCurrentWindow: () => ipcRenderer.invoke('nova:minimize-current-window'),
    toggleMaximizeCurrentWindow: () => ipcRenderer.invoke('nova:toggle-maximize-current-window'),
    getCurrentWindowState: () => ipcRenderer.invoke('nova:get-current-window-state'),
    closeCurrentWindow: () => ipcRenderer.invoke('nova:close-current-window'),
    setSpeechMode: (mode) => ipcRenderer.invoke('nova:set-speech-mode', mode),
    setRecognitionMode: (mode) => ipcRenderer.invoke('nova:set-recognition-mode', mode),
    setPreferredMicDevice: (deviceId) => ipcRenderer.invoke('nova:set-preferred-mic-device', deviceId),
    llm: {
        chat: (payload) => ipcRenderer.invoke('nova:llm-chat', payload || {}),
        healthCheck: (payload) => ipcRenderer.invoke('nova:llm-health-check', payload || {}),
        visionHealthCheck: (payload) => ipcRenderer.invoke('nova:vision-llm-health-check', payload || {}),
        searchVllmModels: (payload) => ipcRenderer.invoke('nova:vllm-model-catalog-search', payload || {}),
        searchOllamaModels: (payload) => ipcRenderer.invoke('nova:ollama-model-catalog-search', payload || {})
    },
    files: {
        choose: (payload) => ipcRenderer.invoke('nova:chat-files-choose', payload || {}),
        describe: (payload) => ipcRenderer.invoke('nova:chat-files-describe', payload || {}),
        getPathForFile: (file) => {
            try {
                if (webUtils?.getPathForFile && file) {
                    return webUtils.getPathForFile(file) || '';
                }
            } catch {
                return '';
            }
            return file?.path || '';
        }
    },
    assetPacks: {
        list: () => ipcRenderer.invoke('nova:asset-packs-list'),
        installFromFolder: () => ipcRenderer.invoke('nova:asset-packs-install-folder'),
        installSample: () => ipcRenderer.invoke('nova:asset-packs-install-sample'),
        activate: (payload) => ipcRenderer.invoke('nova:asset-packs-activate', payload || {}),
        resetActive: (payload) => ipcRenderer.invoke('nova:asset-packs-reset-active', payload || {}),
        uninstall: (payload) => ipcRenderer.invoke('nova:asset-packs-uninstall', payload || {})
    },
    memory: {
        getSnapshot: (payload) => ipcRenderer.invoke('nova:memory-snapshot', payload || {}),
        search: (payload) => ipcRenderer.invoke('nova:memory-search', payload || {}),
        updateBlock: (payload) => ipcRenderer.invoke('nova:memory-update-block', payload || {}),
        resetAffinity: (payload) => ipcRenderer.invoke('nova:memory-reset-affinity', payload || {}),
        clear: (payload) => ipcRenderer.invoke('nova:memory-clear', payload || {}),
        forget: (payload) => ipcRenderer.invoke('nova:memory-forget', payload || {}),
        saveSecret: (payload) => ipcRenderer.invoke('nova:memory-save-secret', payload || {}),
        deleteSecret: (payload) => ipcRenderer.invoke('nova:memory-delete-secret', payload || {})
    },
    rawMemory: {
        status: () => ipcRenderer.invoke('nova:raw-memory-status'),
        replay: (payload) => ipcRenderer.invoke('nova:raw-memory-replay', payload || {}),
        sessions: (payload) => ipcRenderer.invoke('nova:raw-memory-sessions', payload || {})
    },
    memoryProfile: {
        state: () => ipcRenderer.invoke('nova:memory-profile-state'),
        curate: (payload) => ipcRenderer.invoke('nova:memory-profile-curate', payload || {}),
        rebuild: (payload) => ipcRenderer.invoke('nova:memory-profile-rebuild', payload || {})
    },
    chatHistory: {
        load: (payload) => ipcRenderer.invoke('nova:chat-history-load', payload || {}),
        save: (payload) => ipcRenderer.invoke('nova:chat-history-save', payload || {}),
        clear: (payload) => ipcRenderer.invoke('nova:chat-history-clear', payload || {}),
        status: () => ipcRenderer.invoke('nova:chat-history-status')
    },
    vision: {
        capture: (payload) => ipcRenderer.invoke('nova:vision-capture', payload || {}),
        finishRegionSelection: (payload) => {
            ipcRenderer.send('nova:vision-region-selected', payload || {});
        },
        cancelRegionSelection: () => {
            ipcRenderer.send('nova:vision-region-cancelled');
        }
    },
    tts: {
        diagnostic: (payload) => ipcRenderer.send('nova:tts-diagnostic', payload || {}),
        prepareSpokenReply: (payload) => ipcRenderer.invoke('nova:tts-prepare-spoken-reply', payload || {}),
        synthesize: (payload) => ipcRenderer.invoke('nova:tts-synthesize', payload || {})
    },
    voiceRuntime: {
        diagnose: () => ipcRenderer.invoke('nova:voice-runtime-diagnose'),
        getStatus: () => ipcRenderer.invoke('nova:voice-runtime-status'),
        chooseInstallDir: () => ipcRenderer.invoke('nova:voice-runtime-choose-install-dir'),
        bootstrap: (payload) => ipcRenderer.invoke('nova:voice-runtime-bootstrap', payload || {})
    },
    runtimeComponents: {
        getStatus: () => ipcRenderer.invoke('nova:runtime-components-status'),
        installSelected: (payload) => ipcRenderer.invoke('nova:runtime-components-install', payload || {})
    },
    runtimeAssets: {
        scan: () => ipcRenderer.invoke('nova:runtime-assets-scan'),
        delete: (payload) => ipcRenderer.invoke('nova:runtime-assets-delete', payload || {}),
        chooseMigrationRoot: (payload) =>
            ipcRenderer.invoke('nova:runtime-assets-choose-migration-root', payload || {}),
        migrate: (payload) => ipcRenderer.invoke('nova:runtime-assets-migrate', payload || {})
    },
    vllmRuntime: {
        diagnose: (payload) => ipcRenderer.invoke('nova:vllm-runtime-diagnose', payload || {}),
        getStatus: () => ipcRenderer.invoke('nova:vllm-runtime-status'),
        deploy: (payload) => ipcRenderer.invoke('nova:vllm-runtime-deploy', payload || {}),
        chooseLocalModelFolder: () => ipcRenderer.invoke('nova:vllm-local-model-folder-choose'),
        describeLocalModelPath: (payload) => ipcRenderer.invoke('nova:vllm-local-model-path-describe', payload || {}),
        chooseDownloadFolder: (payload) => ipcRenderer.invoke('nova:vllm-download-folder-choose', payload || {}),
        cancel: () => ipcRenderer.invoke('nova:vllm-runtime-cancel')
    },
    ollamaRuntime: {
        diagnose: (payload) => ipcRenderer.invoke('nova:ollama-runtime-diagnose', payload || {}),
        getStatus: () => ipcRenderer.invoke('nova:ollama-runtime-status'),
        inspectInstalledModels: (payload) => ipcRenderer.invoke('nova:ollama-installed-models-inspect', payload || {}),
        deploy: (payload) => ipcRenderer.invoke('nova:ollama-runtime-deploy', payload || {}),
        chooseLocalModelPath: () => ipcRenderer.invoke('nova:ollama-local-model-path-choose'),
        describeLocalModelPath: (payload) => ipcRenderer.invoke('nova:ollama-local-model-path-describe', payload || {}),
        cancel: () => ipcRenderer.invoke('nova:ollama-runtime-cancel')
    },
    transcribeAudio: (audioBytes) => ipcRenderer.invoke('nova:asr-transcribe', audioBytes),
    wake: {
        start: () => ipcRenderer.invoke('nova:wake-start'),
        frame: payload => ipcRenderer.invoke('nova:wake-frame', payload),
        stop: () => ipcRenderer.invoke('nova:wake-stop')
    },
    beginDragPetWindow: () => {
        ipcRenderer.send('nova:begin-drag-pet-window', {});
    },
    dragPetWindow: (payloadOrDeltaX = {}, deltaY = 0) => {
        if (payloadOrDeltaX && typeof payloadOrDeltaX === 'object') {
            ipcRenderer.send('nova:drag-pet-window', payloadOrDeltaX);
            return;
        }
        ipcRenderer.send('nova:drag-pet-window', { deltaX: payloadOrDeltaX, deltaY });
    },
    endDragPetWindow: () => {
        ipcRenderer.send('nova:end-drag-pet-window', {});
    },
    setPetMousePassthrough: (enabled) => {
        ipcRenderer.send('nova:set-pet-mouse-passthrough', { enabled: Boolean(enabled) });
    },
    setPetDialogueExpanded: (payload) =>
        ipcRenderer.invoke('nova:set-pet-dialogue-expanded', payload || {}),
    sendChatMessage: (content, options = {}) => {
        if (content && typeof content === 'object') {
            ipcRenderer.send('nova:chat-send-message', content);
            return;
        }
        ipcRenderer.send('nova:chat-send-message', { content, ...(options || {}) });
    },
    sendChatControl: (payload) => {
        ipcRenderer.send('nova:chat-control', payload || {});
    },
    emitChatEvent: (payload) => {
        ipcRenderer.send('nova:pet-chat-event', payload || {});
    },
    requestChatStateSync: () => {
        ipcRenderer.send('nova:chat-state-sync-request');
    },
    onChatMessageRequest: (listener) => {
        const wrapped = (_event, payload = {}) => listener(payload);
        ipcRenderer.on('nova:chat-send-message', wrapped);
        return () => ipcRenderer.removeListener('nova:chat-send-message', wrapped);
    },
    onChatStateSyncRequest: (listener) => {
        const wrapped = (_event, payload = {}) => listener(payload);
        ipcRenderer.on('nova:chat-state-sync-request', wrapped);
        return () => ipcRenderer.removeListener('nova:chat-state-sync-request', wrapped);
    },
    onChatControlRequest: (listener) => {
        const wrapped = (_event, payload = {}) => listener(payload);
        ipcRenderer.on('nova:chat-control', wrapped);
        return () => ipcRenderer.removeListener('nova:chat-control', wrapped);
    },
    onPetWindowLayout: (listener) => {
        const wrapped = (_event, payload = {}) => listener(payload);
        ipcRenderer.on('nova:pet-window-layout', wrapped);
        return () => ipcRenderer.removeListener('nova:pet-window-layout', wrapped);
    },
    onPetCursorPoint: (listener) => {
        const wrapped = (_event, payload = {}) => listener(payload);
        ipcRenderer.on('nova:pet-cursor-point', wrapped);
        return () => ipcRenderer.removeListener('nova:pet-cursor-point', wrapped);
    },
    onChatEvent: (listener) => {
        const wrapped = (_event, payload = {}) => listener(payload);
        ipcRenderer.on('nova:chat-event', wrapped);
        return () => ipcRenderer.removeListener('nova:chat-event', wrapped);
    },
    onPreferencesUpdated: (listener) => {
        const wrapped = (_event, payload = {}) => {
            if (payload?.preferences && typeof payload.preferences === 'object') {
                Object.assign(initialPreferences, payload.preferences);
            }
            listener(payload);
        };
        ipcRenderer.on('nova:preferences-updated', wrapped);
        return () => ipcRenderer.removeListener('nova:preferences-updated', wrapped);
    },
    onCharacterLabToggle: (listener) => {
        const wrapped = (_event, payload = {}) => listener(payload);
        ipcRenderer.on('nova:character-lab-toggle', wrapped);
        return () => ipcRenderer.removeListener('nova:character-lab-toggle', wrapped);
    },
    assistant: {
        isSupported: true,
        getStatus: () => ipcRenderer.invoke('nova:assistant-status'),
        getToolSurface: () => ipcRenderer.invoke('nova:assistant-tool-surface'),
        validateToolSurface: () => ipcRenderer.invoke('nova:assistant-validate-tool-surface'),
        getHistory: (limit) => ipcRenderer.invoke('nova:assistant-history', { limit }),
        sendMessage: (content, timeoutMs) =>
            ipcRenderer.invoke('nova:assistant-send-message', { content, timeoutMs }),
        abortRun: (runId) => ipcRenderer.invoke('nova:assistant-abort-run', { runId }),
        listSessions: (limit) => ipcRenderer.invoke('nova:assistant-list-sessions', { limit }),
        setSessionKey: (sessionKey) =>
            ipcRenderer.invoke('nova:assistant-set-session-key', { sessionKey }),
        patchSession: (patch) => ipcRenderer.invoke('nova:assistant-patch-session', patch || {}),
        onEvent: (listener) => {
            const wrapped = (_event, payload = {}) => listener(payload);
            ipcRenderer.on('nova:assistant-event', wrapped);
            return () => ipcRenderer.removeListener('nova:assistant-event', wrapped);
        }
    },
    // Enabled by the desktop host independently of isolated preview profiles.
    tasks: initialPreferences?.taskInteractionEnabled === true ? {
        currentSession: payload => ipcRenderer.invoke('nova:task-current-session', payload),
        sessionList: () => ipcRenderer.invoke('nova:task-session-list'),
        switchSession: payload => ipcRenderer.invoke('nova:task-switch-session', payload),
        proactive: payload => ipcRenderer.invoke('nova:task-proactive', payload),
        snapshot: payload => ipcRenderer.invoke('nova:task-snapshot', payload),
        receipt: payload => ipcRenderer.invoke('nova:task-receipt', payload),
        submit: payload => ipcRenderer.invoke('nova:task-submit', payload),
        stop: payload => ipcRenderer.invoke('nova:task-stop', payload),
        confirmRecovery: payload => ipcRenderer.invoke('nova:task-confirm-recovery', payload),
        resource: payload => ipcRenderer.invoke('nova:task-resource', payload),
        toolOutput: payload => ipcRenderer.invoke('nova:task-tool-output', payload),
        revealFile: payload => ipcRenderer.invoke('nova:task-reveal-file', payload),
        onEvent: listener => {
            const wrapped = (_event, payload) => listener(payload);
            ipcRenderer.on('nova:task-event', wrapped);
            return () => ipcRenderer.removeListener('nova:task-event', wrapped);
        }
    } : undefined,
    gateway: {
        isSupported: true,
        getStatus: () => ipcRenderer.invoke('nova:gateway-status'),
        listTools: () => ipcRenderer.invoke('nova:gateway-tools-list'),
        callTool: (payload) => ipcRenderer.invoke('nova:gateway-tools-call', payload || {}),
        runAgent: (payload) => ipcRenderer.invoke('nova:gateway-agent-run', payload || {}),
        interruptAgentRun: (payload) => ipcRenderer.invoke('nova:gateway-agent-interrupt', payload || {}),
        listAudit: (limit) => ipcRenderer.invoke('nova:gateway-audit-list', { limit }),
        onEvent: (listener) => {
            const wrapped = (_event, payload = {}) => listener(payload);
            ipcRenderer.on('nova:gateway-event', wrapped);
            return () => ipcRenderer.removeListener('nova:gateway-event', wrapped);
        }
    },
    agentLab: {
        isSupported: true,
        listRuns: (payload) => ipcRenderer.invoke('nova:agent-lab-runs', payload || {}),
        getRunAnalysis: (payload) => ipcRenderer.invoke('nova:agent-lab-analysis', payload || {}),
        runTask: (payload) => ipcRenderer.invoke('nova:agent-lab-run', payload || {}),
        continueTask: (payload) => ipcRenderer.invoke('nova:agent-lab-continue', payload || {}),
        interruptTask: (payload) => ipcRenderer.invoke('nova:agent-lab-interrupt', payload || {})
    }
});
