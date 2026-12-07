<div align="center">
  <img width="320" alt="Nova 表情贴纸" src="Resources/Emotes/nova/wave.png">
  <h1>NOVA</h1>
  <p><strong>真正能把事情做完的桌面机器人伙伴。</strong></p>
  <p>开源的桌面 AI 伙伴：有活着的 3D 身体、实时语音、长期记忆，<br>以及一个能真正操作电脑的 Agent 运行时。</p>
  <p>
    <a href="https://github.com/MeerTech0/nova/releases"><img alt="Release" src="https://img.shields.io/github/v/release/MeerTech0/nova?style=flat-square&color=9aa3b1"></a>
    <img alt="Platforms" src="https://img.shields.io/badge/platforms-Windows%20·%20macOS%20·%20Linux-0f1216?style=flat-square">
    <img alt="License" src="https://img.shields.io/badge/license-MIT-9aa3b1?style=flat-square">
    <img alt="VRM" src="https://img.shields.io/badge/avatar-VRM%201.0-0f1216?style=flat-square">
  </p>
  <p>
    <a href="#安装"><strong>下载</strong></a> ·
    <a href="docs/README.md">文档</a> ·
    <a href="README.md">English</a> ·
    <a href="https://github.com/MeerTech0/nova/issues">问题反馈</a>
  </p>
</div>

---

## 认识 Nova

Nova 不是一个贴了张脸的聊天窗口。

她是为本项目原创设计的机器人角色：拉丝银色外壳、石墨色内衬、深色面罩，面罩内侧两枚柔和的白色 LED 眼灯，胸口有一颗会随情绪变亮的星核。她以完整的 3D VRM 形象生活在桌面上，而不是一段循环播放的精灵动画。

**Nova 从不假装自己是人类。** 她是一台机器，会直接承认，并且把这当作值得骄傲的事：不会累、不会忘线、永远把你宝贵的注意力放在比自己输出更重要的位置。

性格设定为**同事**而不是吉祥物：冷静、克制、精确，偶尔冷幽默。默认称呼你为「指挥官」，你也可以随时改掉。任务做不到，就说明原因并给出最接近的可行方案；任务做成了，不表演兴奋，只告诉你哪里变了。

| | |
| :--- | :--- |
| **声音** | 平静、内敛、精确 |
| **身体** | 银色铬面、深色面罩、星核 |
| **角色** | 桌面操作者与伙伴 |
| **称呼你为** | 「指挥官」（可配置） |

## 角色设定

| 部件 | 说明 |
| :--- | :--- |
| **格式** | VRM 1.0 人形（`Resources/Nova.vrm`），glTF 二进制，约 5 MB |
| **骨骼** | 19 根符合 VRM 规范的人形骨骼 —— 任何 Mixamo / VRMA 动作都会自动重定向 |
| **面部** | 14 个表情 Blendshape：`blink`、`blinkLeft`、`blinkRight`、`aa`、`ih`、`ou`、`ee`、`oh`、`happy`、`angry`、`sad`、`relaxed`、`surprised`、`love` |
| **肢体语言** | 44 段动作 + 程序化待机、视线与口型，由情绪混合器统一驱动 |
| **表情贴纸** | 36 枚原创机器脸表情，在聊天中内联使用（`Resources/Emotes/nova`） |
| **人格协议** | 模型只输出结构化的 `persona_surface`（情绪、强度、手势意图、视线、任务状态），由角色运行时翻译成动作与表情 |

她的脸是一块从内部发光的黑色镜片 —— 眨眼和情绪都是"光"而不是皮肤，所以缩到 64px 的聊天气泡里依然清楚。

## 核心能力

<table>
<tr>
<td width="33%" valign="top"><h3>看得见</h3>在获得许可后读取屏幕、当前窗口、指定区域或文件，不必让你反复解释眼前的上下文。</td>
<td width="33%" valign="top"><h3>说得出</h3>支持唤醒词监听、流式语音输入输出和完全离线工作的本地语音栈；不方便说话时切换为安静的文字模式。</td>
<td width="33%" valign="top"><h3>记得住</h3>偏好、项目背景和相处方式保存在本地可查阅的记忆账本里，每一行都可以看、可以改、可以删。</td>
</tr>
<tr>
<td valign="top"><h3>做得了</h3>文件、邮件、浏览器、终端、可审阅的代码差异，甚至通过 ADB 操作安卓设备 —— 一条可审计的工具路径，每个关键动作都有权限闸门。</td>
<td valign="top"><h3>说得清</h3>每次工具调用都会留下审计记录。失败时给出证据和恢复路径，而不是假装成功。</td>
<td valign="top"><h3>属于你</h3>自带模型也可以 —— 本地 Ollama / vLLM，或任意托管 API。状态只存在你指定的一个文件夹里，无需注册账号。</td>
</tr>
</table>

## 安装

Nova 为三个桌面平台提供原生安装包，无账号、无遥测。

### Windows 10 / 11 — x64

| 文件 | 说明 |
| :--- | :--- |
| `Nova-Setup-2.0.0-win-x64.exe` | 按用户安装的安装程序，升级时保留你的数据 |
| `Nova-Portable-2.0.0-win-x64.exe` | 单文件绿色版，无需安装 |

从 [最新 Release](https://github.com/MeerTech0/nova/releases/latest) 下载。本地自构建版本未签名，SmartScreen 可能提示，选择 *更多信息 → 仍要运行*。

### macOS 14+ — Apple Silicon 与 Intel

| 文件 | 说明 |
| :--- | :--- |
| `Nova-2.0.0-mac-arm64.dmg` | Apple Silicon（M1 及之后） |
| `Nova-2.0.0-mac-x64.dmg` | Intel Mac |
| `Nova-2.0.0-mac-*.zip` | 便携版应用包 |

默认为未签名版本：首次打开请右键应用 → **打开**，或在**系统设置 → 隐私与安全性**中允许。

### Linux — x64

```bash
# AppImage（便携）
chmod +x Nova-2.0.0-linux-x64.AppImage
./Nova-2.0.0-linux-x64.AppImage

# Debian / Ubuntu
sudo dpkg -i nova_2.0.0_amd64.deb
```

没有 FUSE 2 的新发行版可以用 `--appimage-extract-and-run`。如果 Electron 的 SUID 沙箱受限（`chrome-sandbox` 权限问题），核对校验和后再用 `--no-sandbox` 运行一次。

### 先校验再信任

每个 Release 都附带 `SHA256SUMS-*.txt`：

```bash
sha256sum -c SHA256SUMS-linux-x64.txt
```

### 从源码运行

```bash
git clone https://github.com/MeerTech0/nova.git
cd nova
corepack enable && pnpm install
pnpm dev            # 角色运行时 + Vite 开发服务器（:5173）
pnpm build:desktop  # 生产桌面构建
pnpm dist:win|dist:mac|dist:linux
```

要求：Node 20+、pnpm 10、本地运行时包需要 Python 3.11+。

## 架构

```
┌──────────────────────────────────────────────────────────────┐
│ Electron 主进程                                               │
│   agent-loop/            任务 Agent 与工具执行器                │
│   nova-*.cjs             网关、记忆、人格、视觉                  │
│   skills/, prompts/      能力包与系统提示词                     │
├──────────────────────────────────────────────────────────────┤
│ 渲染进程（Vite + three.js）                                    │
│   character/             VRM 驱动、表情控制器、动作库、场景导演   │
│   pet-app.js             桌面本体窗口                          │
│   chat / control panels  聊天、设置、权限                       │
├──────────────────────────────────────────────────────────────┤
│ 本地运行时（Python）                                            │
│   ASR · TTS · 唤醒词 · 网页/搜索运行时                          │
└──────────────────────────────────────────────────────────────┘
```

- **角色运行时** —— 模型从不直接驱动动画。它只发出语义化的 `persona_surface`，渲染层负责把它映射成动作、表情、视线和待机行为。
- **工具层** —— 每个能力（文件、终端、邮件、浏览器、电脑、视觉）都是一份带权限、限额和审计记录的契约。
- **记忆** —— 本地账本上的词法 + 向量混合检索，由记忆策展器判断什么值得留下。

```bash
pnpm test:production      # 生产闭环测试
pnpm nova:smoke-gateway   # 网关冒烟
pnpm nova:tool-doctor     # 工具面诊断
```

## 隐私

| 能力 | 默认状态 |
| :--- | :--- |
| 屏幕捕获 | 按次授权、区域限定 |
| 文件访问 | 限定在你指定的目录边界内 |
| 终端命令 | 需批准、全程可审计 |
| 麦克风 / 音频 | 默认本地处理，除非你主动选择托管模型 |
| 记忆 | 保存在磁盘，位置由你决定 |

## 项目状态

| | |
| :--- | :--- |
| **已稳定** | 桌面形象、聊天、语音、记忆、文件/代码/电脑工具、三平台安装包 |
| **开发中** | 长任务可靠性、插件生态、跨设备会话 |
| **不支持** | 移动端、多用户服务器 |

## 致谢与许可

Nova 是开源项目 [AILIS](https://github.com/haowenGuo/AILIS)（MIT）的重品牌扩展版本。原版权声明已保留在 [LICENSE](LICENSE)，所有改动记录见 [NOTICE.md](NOTICE.md)。

- 角色模型、表情集、Logo 与网站美术：为 Nova 原创。
- `Resources/VRMA_MotionPack` 中的动作文件为第三方资源，授权见该目录内的 Readme 文件。
- 所有依赖保留各自许可证。

**MIT** © 2026 Nova Team
