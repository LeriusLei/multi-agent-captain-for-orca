[![English](images/en-active.svg)](README.md) [![简体中文](images/zh.svg)](README.zh-CN.md)

# Multi-Agent Captain for Orca

![Multi-Agent Captain for Orca](images/banner.jpg)

**Which agent is waiting for you?** Filter to **Waiting**, open the project and see the next task to review. Keep the rest of the team visible as statuses change.

**[Download v1.1.0](https://github.com/LeriusLei/multi-agent-captain-for-orca/releases/latest)** · Screenshots show sample data.

![Checkout agents with a waiting reviewer at the top](preview.png)

### Follow several agents from one sidebar

- **Start with blockers.** Switch between projects and conversations, search by task and filter to agents that need a decision.
- **Keep large teams readable.** Browse five members at a time. Open a session to inspect its status history and available token counts.
- **Check what ran together.** Compare activity intervals in **Timeline**. Open a local trace to inspect recorded delegation calls.

![English timeline of five checkout agents](images/timeline.png)

Lines in the project view show membership. A timeline includes idle gaps. A handoff appears in session details only when the record contains a delegation call.

## Install

In Orca Desktop 1.4.299 or later, open **Settings → Plugins** and add this GitHub repository. Review the permissions, then open **Workspaces → Multi-Agent Captain** in the right sidebar. Use the top-right language button for English or Chinese.

```text
https://github.com/LeriusLei/multi-agent-captain-for-orca
```

**Missing a project?** Sessions without a workspace are grouped by agent. Choose **Find unlinked projects → Match folders** to match local Codex session headers to folders. Clear the matches at any time.

**Privacy** · The worker runs with your account’s permissions and reads workspace, agent and session summaries. **Read this session** opens a matching local log and displays excerpts. The plugin makes no model calls and uploads no logs. Check visible text before sharing.

[Download ZIP](https://github.com/LeriusLei/multi-agent-captain-for-orca/releases/download/v1.1.0/multi-agent-captain-for-orca-1.1.0.zip) · [Usage guide and data limits](GUIDE.md)

---

[GPLv3](LICENSE) · [Orca Context](https://github.com/LeriusLei/orca-context) · [DSH edition](https://github.com/LeriusLei/multi-agent-captain)
