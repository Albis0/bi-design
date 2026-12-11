import {
	ChevronRight24Filled,
	WeatherMoon20Filled,
	WeatherSunny20Filled,
} from "@fluentui/react-icons";
import { flushSync } from "react-dom";
import "../styles/settings.css";
import { useState } from "react";

function Settings({
	toggleSettings,
	toggleClassName,
	theme,
	setTheme,
}: {
	toggleSettings: () => void;
	toggleClassName: string;
	theme: string;
	setTheme: (next: string) => void;
}) {
	const [isAutoSaveOn, setIsAutoSaveOn] = useState(
		localStorage.getItem("isAutoSaveOn") === "true",
	);

	function changeTheme() {
		const next = theme === "dark" ? "light" : "dark";
		if (!document.startViewTransition) {
			setTheme(next);
			return;
		}
		document.startViewTransition(() => {
			flushSync(() => setTheme(next));
		});
	}

	return (
		<div className={`settings-wrapper  ${toggleClassName} `}>
			<div className="settings-nav">
				<ChevronRight24Filled
					className="settings-chevron"
					onClick={toggleSettings}
				/>
				<div className="theme-wrapper">
					{theme === "dark" ? (
						<WeatherMoon20Filled onClick={changeTheme} />
					) : (
						<WeatherSunny20Filled onClick={changeTheme} />
					)}
				</div>
			</div>
			<div className="settings-content">
				<div className="autosave-wrapper">
					<span>Auto Save</span>
					<button
						type="button"
						role="switch"
						aria-checked={isAutoSaveOn}
						className={"switch"}
						onClick={() => {
							localStorage.setItem("isAutoSaveOn", String(isAutoSaveOn));
							setIsAutoSaveOn(!isAutoSaveOn);
						}}
					>
						<span   className={`switch-knob  ${isAutoSaveOn ? "on" : ""}`} />
					</button>
				</div>
			</div>
		</div>
	);
}
export default Settings;
