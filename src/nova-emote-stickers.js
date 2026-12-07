const STICKER_ASSET_ROOT = 'Resources/Emotes/nova';
const STICKER_INLINE_ASSET_ROOT = 'Resources/Emotes/nova-small';

export const NOVA_EMOTE_STICKERS = Object.freeze([
    {
        id: 'happy',
        label: 'NOVA 开心',
        asset: `${STICKER_ASSET_ROOT}/happy.png`,
        tokens: ['😊', '😄', '😃', '😁', '😆', '🙂', '☺️']
    },
    {
        id: 'shy',
        label: 'NOVA 害羞',
        asset: `${STICKER_ASSET_ROOT}/shy.png`,
        tokens: ['🥺', '🥹', '😳', '🙈', '(/ω＼)', '(*/ω＼*)']
    },
    {
        id: 'sparkle',
        label: 'NOVA 闪闪',
        asset: `${STICKER_ASSET_ROOT}/sparkle.png`,
        tokens: ['✨', '🌟', '💫', '⭐']
    },
    {
        id: 'love',
        label: 'NOVA 喜欢',
        asset: `${STICKER_ASSET_ROOT}/love.png`,
        tokens: ['💕', '💖', '💗', '💓', '🧡', '❤️', '♥️']
    },
    {
        id: 'sad',
        label: 'NOVA 委屈',
        asset: `${STICKER_ASSET_ROOT}/sad.png`,
        tokens: ['😢', '🥲', '😞', '😔', '☹️', '🙁', '呜呜', '呜…']
    },
    {
        id: 'surprised',
        label: 'NOVA 惊讶',
        asset: `${STICKER_ASSET_ROOT}/surprised.png`,
        tokens: ['😮', '😯', '😲', '😱']
    },
    {
        id: 'laugh',
        label: 'NOVA 笑哭',
        asset: `${STICKER_ASSET_ROOT}/laugh.png`,
        tokens: ['🤣', '😂', '😹', '哈哈哈', '哈哈']
    },
    {
        id: 'wink',
        label: 'NOVA 眨眼',
        asset: `${STICKER_ASSET_ROOT}/wink.png`,
        tokens: ['😉', '😜', '😝']
    },
    {
        id: 'kiss',
        label: 'NOVA 亲亲',
        asset: `${STICKER_ASSET_ROOT}/kiss.png`,
        tokens: ['😘', '😚', '😙', '😗', '💋']
    },
    {
        id: 'cool',
        label: 'NOVA 酷',
        asset: `${STICKER_ASSET_ROOT}/cool.png`,
        tokens: ['😎', '🕶️']
    },
    {
        id: 'thinking',
        label: 'NOVA 思考',
        asset: `${STICKER_ASSET_ROOT}/thinking.png`,
        tokens: ['🤔', '🧐']
    },
    {
        id: 'confused',
        label: 'NOVA 困惑',
        asset: `${STICKER_ASSET_ROOT}/confused.png`,
        tokens: ['😕', '🙃', '🤨', '😬']
    },
    {
        id: 'sweat',
        label: 'NOVA 冒汗',
        asset: `${STICKER_ASSET_ROOT}/sweat.png`,
        tokens: ['😅', '😓', '💦']
    },
    {
        id: 'worried',
        label: 'NOVA 担心',
        asset: `${STICKER_ASSET_ROOT}/worried.png`,
        tokens: ['😟', '😰', '😥', '😨']
    },
    {
        id: 'cry',
        label: 'NOVA 大哭',
        asset: `${STICKER_ASSET_ROOT}/cry.png`,
        tokens: ['😭', '😿']
    },
    {
        id: 'angry',
        label: 'NOVA 炸毛',
        asset: `${STICKER_ASSET_ROOT}/angry.png`,
        tokens: ['😤', '😠', '😡', '💢']
    },
    {
        id: 'sleepy',
        label: 'NOVA 困困',
        asset: `${STICKER_ASSET_ROOT}/sleepy.png`,
        tokens: ['😴', '🥱', '💤']
    },
    {
        id: 'calm',
        label: 'NOVA 放松',
        asset: `${STICKER_ASSET_ROOT}/calm.png`,
        tokens: ['😌', '😇']
    },
    {
        id: 'proud',
        label: 'NOVA 得意',
        asset: `${STICKER_ASSET_ROOT}/proud.png`,
        tokens: ['😏', '😼']
    },
    {
        id: 'party',
        label: 'NOVA 庆祝',
        asset: `${STICKER_ASSET_ROOT}/party.png`,
        tokens: ['🥳', '🎉', '🎊']
    },
    {
        id: 'thumbs_up',
        label: 'NOVA 点赞',
        asset: `${STICKER_ASSET_ROOT}/thumbs_up.png`,
        tokens: ['👍', '👍🏻', '👍🏼', '👍🏽', '👌']
    },
    {
        id: 'clap',
        label: 'NOVA 鼓掌',
        asset: `${STICKER_ASSET_ROOT}/clap.png`,
        tokens: ['👏', '👏🏻', '👏🏼', '👏🏽']
    },
    {
        id: 'thanks',
        label: 'NOVA 感谢',
        asset: `${STICKER_ASSET_ROOT}/thanks.png`,
        tokens: ['🙏', '🙏🏻', '🙇', '🙇‍♀️', '🙇‍♂️']
    },
    {
        id: 'wave',
        label: 'NOVA 挥手',
        asset: `${STICKER_ASSET_ROOT}/wave.png`,
        tokens: ['👋', '👋🏻', '👋🏼', '👋🏽']
    },
    {
        id: 'hug',
        label: 'NOVA 抱抱',
        asset: `${STICKER_ASSET_ROOT}/hug.png`,
        tokens: ['🤗', '🫂']
    },
    {
        id: 'dizzy',
        label: 'NOVA 晕乎乎',
        asset: `${STICKER_ASSET_ROOT}/dizzy.png`,
        tokens: ['😵‍💫', '😵', '🌀']
    },
    {
        id: 'neutral',
        label: 'NOVA 无语',
        asset: `${STICKER_ASSET_ROOT}/neutral.png`,
        tokens: ['😐', '😑', '😶', '🫥']
    },
    {
        id: 'eyes',
        label: 'NOVA 偷看',
        asset: `${STICKER_ASSET_ROOT}/eyes.png`,
        tokens: ['👀']
    },
    {
        id: 'idea',
        label: 'NOVA 灵光一闪',
        asset: `${STICKER_ASSET_ROOT}/idea.png`,
        tokens: ['💡']
    },
    {
        id: 'facepalm',
        label: 'NOVA 扶额',
        asset: `${STICKER_ASSET_ROOT}/facepalm.png`,
        tokens: ['🤦', '🤦‍♀️', '🤦‍♂️']
    }
]);

const TOKEN_TO_STICKER = new Map(
    NOVA_EMOTE_STICKERS.flatMap((sticker) => sticker.tokens.map((token) => [token, sticker]))
);

const SORTED_TOKENS = [...TOKEN_TO_STICKER.keys()].sort((left, right) => right.length - left.length);

function createResourceUrl(relativePath = '') {
    const normalizedPath = String(relativePath || '').replace(/\\/g, '/').replace(/^\/+/, '');
    if (!normalizedPath) {
        return '';
    }
    if (typeof window !== 'undefined' && typeof window.novaDesktop?.resourceUrl === 'function') {
        return window.novaDesktop.resourceUrl(normalizedPath);
    }
    try {
        const configuredRoot = typeof document !== 'undefined'
            ? document.querySelector('meta[name="nova-resource-root"]')?.content
            : '';
        const resourceRoot = configuredRoot || './';
        return new URL(`${resourceRoot}${normalizedPath}`, document.baseURI).href;
    } catch {
        return normalizedPath;
    }
}

function getInlineStickerAsset(sticker = {}) {
    const asset = String(sticker.inlineAsset || sticker.asset || '').replace(/\\/g, '/');
    if (!asset) {
        return '';
    }
    return asset.replace(`${STICKER_ASSET_ROOT}/`, `${STICKER_INLINE_ASSET_ROOT}/`);
}

export function resolveNovaEmoteSticker(token) {
    return TOKEN_TO_STICKER.get(token) || null;
}

export function splitTextByNovaEmoteTokens(text = '') {
    const source = String(text || '');
    const parts = [];
    let buffer = '';
    let index = 0;

    const flushBuffer = () => {
        if (buffer) {
            parts.push({ type: 'text', text: buffer });
            buffer = '';
        }
    };

    while (index < source.length) {
        const matchedToken = SORTED_TOKENS.find((token) => source.startsWith(token, index));
        if (matchedToken) {
            flushBuffer();
            parts.push({
                type: 'sticker',
                token: matchedToken,
                sticker: resolveNovaEmoteSticker(matchedToken)
            });
            index += matchedToken.length;
            continue;
        }

        const nextChar = Array.from(source.slice(index))[0] || source[index];
        buffer += nextChar;
        index += nextChar.length;
    }

    flushBuffer();
    return parts;
}

export function appendTextWithNovaEmotes(parent, text = '', { enabled = false } = {}) {
    if (!parent) {
        return;
    }
    if (!enabled) {
        parent.appendChild(document.createTextNode(String(text || '')));
        return;
    }

    for (const part of splitTextByNovaEmoteTokens(text)) {
        if (part.type !== 'sticker' || !part.sticker) {
            parent.appendChild(document.createTextNode(part.text || ''));
            continue;
        }
        const image = document.createElement('img');
        const inlineAsset = getInlineStickerAsset(part.sticker);
        const fallbackAsset = part.sticker.asset;
        image.className = 'nova-emote-sticker';
        image.src = createResourceUrl(inlineAsset || fallbackAsset);
        image.alt = part.sticker.label;
        image.title = `${part.sticker.label}（${part.token}）`;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.dataset.novaEmote = part.sticker.id;
        image.dataset.originalToken = part.token;
        image.onerror = () => {
            const fallbackUrl = createResourceUrl(fallbackAsset);
            if (fallbackUrl && image.src !== fallbackUrl) {
                image.src = fallbackUrl;
            }
        };
        parent.appendChild(image);
    }
}
