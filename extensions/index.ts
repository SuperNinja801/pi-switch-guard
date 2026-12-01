/**
 * pi-switch-guard — don't let `/resume` and `/new` silently kill a running turn.
 *
 * Pi's switchSession()/newSession() call `session.abort()` on the current session before swapping
 * runtimes. This extension hooks `session_before_switch` and, while the agent is still working,
 * asks for confirmation first; cancelling keeps the current session (and its in-flight turn) alive.
 */
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function switchGuard(pi: ExtensionAPI): void {
	pi.on("session_before_switch", async (event, ctx) => {
		if (ctx.isIdle()) return;
		const what = event.reason === "new" ? "新建会话" : "切换会话";
		if (!ctx.hasUI) return { cancel: true };
		const ok = await ctx.ui.confirm(what, `当前会话还在回答中，${what}会中止它。仍要继续？`);
		return { cancel: !ok };
	});
}
