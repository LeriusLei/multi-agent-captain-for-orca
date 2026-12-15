# Multi-Agent Captain for Orca · 多智能体洞察

A live, bilingual team dashboard for Orca Desktop. It groups terminals and past sessions by workspace and project. A project connects its members without claiming that one agent created the others.

**用法**　先看哪些成员待确认或正在执行，点击状态过滤，再打开项目和会话。关系图每页显示 5 名成员。时间线展示可见记录的首末时间，可能包含等待。点击右上角的 **EN / 中文** 切换语言。

- **Overview** · No conversation is selected on startup. Waiting agents come first. Switch from project cards to conversations, select a workspace, or search for a title, branch, agent or session ID.
- **Network and timeline** · Connections show project membership. A short tick marks a single observation. Activity intervals include gaps and do not measure utilized CPU time.
- **Session detail** · Follow changes observed while the panel is open. Choose **Read this session** or open a local transcript to see explicit delegation tool calls. Returning from a tool does not certify successful completion of the delegated task. Search and page through large groups of calls.
- **Scope** · Orca does not expose every operating-system process, subagent transcript or parent link. The plugin never assigns a synthetic lead. A conversation title appears only in a session list or detail.

## Install · 安装

Requires **Orca Desktop 1.4.299+** with plugins enabled. This package ships its HTML, CSS and ES modules directly. No npm install or model key is needed.

在 Orca 桌面版的插件设置中从 GitHub 仓库安装，或使用以下命令。安装前请核对 Orca 展示的权限并自行确认，启用后在侧栏打开插件。

```sh
orca plugin install LeriusLei/multi-agent-captain-for-orca
```

The CLI may return an approval request. Review the capabilities and use the confirmation shown by your own installation. You can also install an unpacked checkout with `orca plugin install .`. This repository targets desktop frames, including their local module loading.





## Data and privacy · 数据边界

- The trusted Node worker runs with your account's access. It requests workspace, agent and history read permissions and private preference storage. The [Orca host API](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-host-api.md) provides live status and up to 200 history summaries per query. Select one workspace to narrow a truncated list. Remote history, hidden context and most subagent transcripts are unavailable.
- The dashboard refreshes on host events and about every 6.5 seconds. Other workspaces are scanned in batches. History is cached for 15 seconds. Refresh forces a new query. Titles can include parts of prompts.
- **Read this session** is an explicit, temporary local-file action. For a listed local Codex or Claude session with a UUID, the worker looks for a matching rollout under `~/.codex/sessions` near the recorded creation date, or an exact session filename under `~/.claude/projects`. It verifies the ID before returning excerpts and summary data to this plugin. Stop reading or return to the list to discard local details. Custom roots and WSL paths may need a manual import.
- **Open local logs** accepts uncompressed JSON / JSONL, including supported Codex, Claude, DSH events and Captain trace fields. Up to 12 files, each at most 32 MiB and 60,000 events. Only the visible panel processes manual imports. Excerpts are limited to 3,000 characters and can be shortened to fit the bridge. Oversized detail responses require manual import. Close the panel or use **Clear imports** to discard imports.
- 只在可信设备安装。标题、消息片段、工具和文件名可能含有隐私。汇总默认来自宿主。点击「匹配文件夹」可检查未关联的本机 Codex 日志首行。点击「读取此会话」后才读取会话明细。插件不发送模型请求，不上传日志，不控制终端，不更改历史会话。语言和显示偏好保存在插件自己的存储区。

## Unlinked history

Orca can include sessions outside a known workspace. These are grouped by agent source. Choose **Find unlinked projects → Match folders** to check the first line of eligible local Codex logs for a matching session ID and working folder. Only the first 64 KiB are read per candidate. The worker returns a folder name and temporary grouping key. Workspace assignments take precedence. Clearing matches or closing the panel discards the grouping. It never edits Orca's project list.

The panel masks common credential patterns and home folder names in selected labels and excerpts. This is best effort. Review visible titles, file names and excerpts before sharing. A plugin worker has the full local authority of your user account.

## Verify

```sh
orca plugin validate . --json
orca plugin test . --json
orca plugin check . --json
node --test analysis.spec.mjs
python ui_test.py
```

The worker tests use Orca's official mock host. Parser tests use Node 22+ and synthetic data. The optional HTML test needs Python 3.11+, Playwright and installed Chrome. Set `BROWSER_CHANNEL=chromium` to use Playwright's installed Chromium. It covers 128 members, simulated status updates, language changes, imports, malformed files and narrow layouts. The tests do not approve the plugin on your account.

Licensed under [GPLv3](LICENSE). Independent community project. See the [Orca authoring guide](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-authoring.md) for the separate directory listing process.
