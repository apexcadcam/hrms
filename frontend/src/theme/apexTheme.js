// Apex: follow the signed-in user's ERPNext desk theme (Light, Dark or
// Automatic = the device's setting) by toggling html.apex-dark (apex-dark.css).
import { call } from "frappe-ui"

const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null
let mode = "Light"

function apply() {
	const dark = mode === "Dark" || (mode === "Automatic" && media?.matches)
	document.documentElement.classList.toggle("apex-dark", !!dark)
}

export async function applyDeskTheme() {
	try {
		mode = (await call("apex_customization.apex_hr_automation.hr_app.desk_theme")) || "Light"
	} catch (e) {
		mode = "Light"
	}
	apply()
}

media?.addEventListener?.("change", apply)
