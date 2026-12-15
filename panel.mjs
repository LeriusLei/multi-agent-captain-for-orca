import {
  detailChoice,
  S,
  t,
  esc,
  fmt,
  when,
  btn,
  stats,
  line,
  status,
  empty,
  tabs,
  pager,
  search,
  rows,
  matches,
  running,
  wait,
  inScope,
  workspacePicker,
  sessionCard,
  boot,
} from "./ui.mjs";
import { total } from "./analysis.mjs";
let mode = "project",
  tab = "network",
  delegatePage = 0,
  delegateQuery = "";
const phase = (r) =>
  wait(r)
    ? "waiting"
    : r.state === "working"
      ? "running"
      : r.live
        ? "done"
        : "history";
const priority = (r) =>
  ["waiting", "running", "done", "history"].indexOf(phase(r));
const color = ["var(--warn)", "var(--ok)", "var(--accent)", "var(--muted)"];
const label = (r) =>
  (r.source ? r.source + t(" · 未关联", " · Unlinked") : r.project) ||
  (r.detail ? t("本地导入", "Local import") : t("未归组", "Unassigned"));
function overview() {
  const all = rows().filter(
    (r) => inScope(r) && (!S.project || r.projectId === S.project),
  );
  const projects = new Set(all.map((r) => r.projectId));
  const categories = [
    ["waiting", t("待确认", "Waiting")],
    ["running", t("执行中", "Working")],
    ["done", t("已结束", "Done")],
    ["history", t("历史与导入", "History & files")],
  ].map(([k, l]) => [k, l, all.filter((r) => phase(r) === k).length]);
  const filtered = all
    .filter((r) => (!S.status || phase(r) === S.status) && matches(r))
    .sort((a, b) => priority(a) - priority(b) || b.at - a.at);
  const groups = new Map();
  for (const row of filtered) {
    if (!groups.has(row.projectId)) groups.set(row.projectId, []);
    groups.get(row.projectId).push(row);
  }
  const projectMode = !S.project && mode === "project";
  const items = projectMode ? [...groups.values()] : filtered;
  const size = projectMode ? 8 : 5,
    p = Math.min(S.page, Math.max(0, Math.ceil(items.length / size) - 1)),
    visible = items.slice(p * size, (p + 1) * size);
  const groupTitle = S.project
    ? label(all[0] || {})
    : S.spaces.find((w) => w.id === S.workspace)?.name ||
      (S.workspace && all[0] ? label(all[0]) : "Orca");
  let body;
  if (projectMode)
    body = `<div class="list wide">${visible.map((g) => btn("project", `<strong>${esc(label(g[0]))}</strong><span class="tag">${g.length} ›</span><small>${g[0].bucket ? t("历史记录", "History") : new Set(g.map((r) => r.workspaceId)).size + t(" 个工作区", " workspaces")} · ${g.filter(running).length} ${t("活跃", "active")}</small>${g.some(wait) ? '<span class="warning">' + t("待确认", "Waiting") + "</span>" : "<small>" + fmt(total(g, "tokens")) + " tok</small>"}`, g[0].projectId, null, "item")).join("")}</div>`;
  else if (tab === "network")
    body = `<div class="tree"><div class="lead">${esc(groupTitle)}</div>${visible.map((r) => `<div class="branch ${running(r) ? "active" : ""}">${sessionCard(r)}</div>`).join("")}</div><small>${t("连线表示项目归属。打开会话查看活动和有记录的委派。", "Lines show membership. Open a session for activity and recorded delegations.")}</small>`;
  else {
    const timed = visible.filter((x) => x.at),
      start = Math.min(
        ...timed.map((r) => r.createdAt || r.stateStartedAt || r.at),
      ),
      end = Math.max(...timed.map((r) => r.at)),
      span = Math.max(end - start, 1);
    body =
      visible
        .map((r) => {
          const a = r.createdAt || r.stateStartedAt || r.at;
          return `<section>${sessionCard(r)}${r.at ? `<div class="track"><i style="margin-left:${Math.min(98, Math.max(0, ((a - start) * 100) / span))}%;width:${Math.max(2, ((r.at - a) * 100) / span)}%;background:${color[priority(r)]}"></i></div>` : ""}</section>`;
        })
        .join("") +
      `<small>${t("首末记录区间，可能包含等待。短线表示单个时间点。", "First to last recorded activity, including gaps. Ticks mark single observations.")}</small>`;
  }
  const pending = S.spaces.filter((w) => !w.scanned).length;
  return `<div class="bar">${S.project ? btn("home", "‹ " + t("所有项目", "All projects")) : ""}${workspacePicker()}</div>
 ${stats([
   [
     projects.size,
     all.some((r) => r.bucket || !r.workspaceId)
       ? t("分组", "Groups")
       : t("项目", "Projects"),
   ],
   [all.filter((x) => x.live).length, t("在线成员", "Live agents")],
   [all.filter(wait).length, t("待确认", "Waiting")],
   [all.length, t("会话", "Sessions")],
 ])}
 <article><div class="bar"><h2>${t("智能体工作流", "Agent workflow")}</h2><small>${pending ? t("待同步 ", "Syncing ") + pending : t("按状态筛选", "Filter by status")}</small></div>
 <div class="track">${categories.map(([, l, n], i) => (n ? `<i title="${l} · ${n}" style="flex:${n};background:${color[i]}"></i>` : "")).join("")}</div>
 ${tabs("filter", [["", t("全部", "All")], ...categories.map(([k, l, n], i) => [k, `<i class="dot" style="color:${color[i]}"></i>${l} ${n}`])], S.status)}</article>
 <div class="bar">${
   S.project
     ? "<h2>" + esc(groupTitle) + "</h2>"
     : tabs(
         "mode",
         [
           ["project", t("项目", "Projects")],
           ["sessions", t("会话", "Sessions")],
         ],
         mode,
       )
 }
 ${
   !projectMode
     ? tabs(
         "tab",
         [
           ["network", t("关系图", "Network")],
           ["timeline", t("时间线", "Timeline")],
         ],
         tab,
       )
     : ""
 }</div>${search()}
 ${items.length ? body : empty()}${pager("page", p, items.length, size)}`;
}
function detail(r) {
  const d = r.detail,
    events = S.history.filter((v) => v.id === r.id),
    kids = d?.delegates || [];
  const found = kids.filter((k) =>
      k.name.toLowerCase().includes(delegateQuery.toLowerCase()),
    ),
    p = delegatePage;
  return `<div>${btn("back", "‹ " + t("返回", "Back"))}</div><article><div class="bar"><h2>${esc(r.title)}</h2>${status(r)}</div><small>${esc([r.agent, r.workspace, r.branch].filter(Boolean).join(" · "))}</small>
 ${line(t("首次记录", "First record"), when(r.createdAt))}${line(t("最近活动", "Latest activity"), when(r.at))}${line(t("消息", "Messages"), fmt(r.messageCount))}${line("Tokens", fmt(r.tokens))}</article>
 ${detailChoice(r)}<article><h2>${t("委派记录", "Delegations")} · ${kids.length}</h2>
 ${
   kids.length
     ? `<input class="search" type="search" data-field="delegate" placeholder="${t("查找子任务", "Find a task")}" value="${esc(delegateQuery)}"><div class="tree"><div class="lead">${esc(r.agent)}</div>${found
         .slice(p * 5, p * 5 + 5)
         .map(
           (k) =>
             `<div class="branch"><div class="box"><b>${esc(k.name)}</b><small>${when(k.at)} · ${k.call.end ? t("工具已返回", "Call returned") : t("无返回记录", "No result recorded")}</small></div></div>`,
         )
         .join(
           "",
         )}</div>${found.length ? pager("delegate-page", p, found.length, 5) : empty()}`
     : empty(
         t(
           "当前来源未提供委派事件。可导入含工具调用的记录。",
           "No delegation events from this source. Import a tool transcript for detail.",
         ),
       )
 }</article>
 <article><h2>${t("最近活动", "Recent activity")}</h2>${
   d
     ? d.parts
         .slice(-12)
         .reverse()
         .map((a) => line(when(a.at), a.kind === "tool" ? a.text : a.kind))
         .join("")
     : events.length
       ? events
           .map((a) => `<div class="line">${when(a.at)}${status(a)}</div>`)
           .join("")
       : line(when(r.at), t("会话最后更新", "Last session update"))
 }</article>`;
}
boot(
  () => {
    const r = rows().find((r) => r.id === S.selected);
    return S.selected
      ? r
        ? detail(r)
        : btn(
            "back",
            "‹ " + t("会话已离开列表，返回", "No longer listed · Back"),
          )
      : overview();
  },
  (k, v) => {
    if (k === "session") {
      S.selected = v;
      delegatePage = 0;
      delegateQuery = "";
      window.scrollTo(0, 0);
    }
    if (k === "back") S.selected = "";
    if (k === "delegate") {
      delegateQuery = v;
      delegatePage = 0;
    }
    if (k === "delegate-page") delegatePage = +v;
    if (k === "project") {
      S.project = v;
      S.page = 0;
    }
    if (k === "home") {
      S.project = "";
      mode = "project";
      S.page = 0;
    }
    if (k === "mode") {
      mode = v;
      S.page = 0;
    }
    if (k === "filter") {
      S.status = v;
      S.page = 0;
    }
    if (k === "tab") tab = v;
  },
);
