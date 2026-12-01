# pi-switch-guard

Pi 的 `/resume` 和 `/new` 会先 `abort()` 当前会话再换运行时，正在生成的回答会被直接掐掉。
这个插件挂 `session_before_switch`：当前会话还在回答时先弹确认框，选「否」就留在当前会话，回答继续；
空闲时完全不干预。无 UI（headless）时直接拒绝切换。

`~/.pi/agent/settings.json` 的 `packages` 加 `"../plugins/switch-guard"`，`/reload` 生效。
