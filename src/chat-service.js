import { NOVADesktopChatService } from './nova-chat-service.js';
import { createNovaCompanionChatService } from './nova-companion-chat-service.js';
import { NOVAHostedGatewayClient } from './nova-hosted-gateway-client.js';
import { CONFIG } from './config.js';

export function createChatService() {
    const desktopAgentAvailable = Boolean(
        window.novaDesktop?.platform === 'electron' &&
        window.novaDesktop?.gateway?.isSupported &&
        typeof window.novaDesktop?.gateway?.runAgent === 'function'
    );
    const hostedAgentAvailable = Boolean(
        window.novaDesktop?.platform !== 'electron' &&
        CONFIG.HOSTED_AGENT_ENABLED &&
        CONFIG.BACKEND_BASE_URL
    );
    const useDesktopAgent = desktopAgentAvailable;
    const useHostedAgent = !useDesktopAgent && hostedAgentAvailable;
    const service = useDesktopAgent
        ? new NOVADesktopChatService({ runtimeKind: 'desktop' })
        : useHostedAgent
            ? new NOVADesktopChatService({
                  gateway: new NOVAHostedGatewayClient(),
                  runtimeKind: 'hosted'
              })
            : createNovaCompanionChatService();
    service.conversationMode = useDesktopAgent || useHostedAgent ? 'assistant' : 'daily';
    return service;
}
