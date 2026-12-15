[![English](images/en.svg)](README.md) [![简体中文](images/zh-active.svg)](README.zh-CN.md)

# 多智能体洞察 · Orca

![多智能体洞察 · Orca](images/banner.jpg)

**哪个智能体在等你确认？** 点「待确认」，进入对应项目，就能找到需要你处理的任务。其他成员的进度也会在侧栏更新。

**[下载 v1.1.0](https://github.com/LeriusLei/multi-agent-captain-for-orca/releases/latest)** · 截图使用模拟数据。

![一个待确认任务和正在执行的智能体](preview.png)

### 一边工作，一边看团队进度

- **先处理阻塞。** 在项目和会话之间切换，按状态过滤，也可以直接搜索任务。
- **逐个查看成员。** 关系图每页展示 5 人。打开会话，查看面板观察到的状态变化和用量。
- **对比并行时间。** 切换时间线查看各任务的活动区间。读取本地日志后，还能查看记录中的委派调用。

![团队成员时间线](images/timeline.png)

项目图的连线表示成员归属。时间区间可能包含等待。只有日志明确记录了委派调用，详情中才会显示该委派。

## 安装

在 Orca Desktop 1.4.299 或更高版本中，打开「设置 → 插件」，从 GitHub 添加下方仓库，检查权限并确认。切换到「工作区」，在右侧栏打开 **Multi-Agent Captain**。右上角可切换中文和英文。

```text
https://github.com/LeriusLei/multi-agent-captain-for-orca
```

**会话未归组？** 没有关联工作区的记录先按来源展示。选择「找回未关联的项目 → 匹配文件夹」，可临时按本机 Codex 日志首行里的项目文件夹归组，随时可以清除。

**隐私**　插件以你的系统账户权限运行，默认读取工作区、智能体状态和会话摘要。「读取此会话」会打开匹配的本机日志并显示片段。插件不会上传日志或调用模型。分享前请检查可见标题和内容。

[下载 ZIP](https://github.com/LeriusLei/multi-agent-captain-for-orca/releases/download/v1.1.0/multi-agent-captain-for-orca-1.1.0.zip) · [使用指南与数据范围](GUIDE.md)

---

[GPLv3](LICENSE) · [Orca Context](https://github.com/LeriusLei/orca-context) · [DSH edition](https://github.com/LeriusLei/multi-agent-captain)
