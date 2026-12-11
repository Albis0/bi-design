import {
	ChevronRight24Filled,
	WeatherMoon20Filled,
	WeatherSunny20Filled,
} from "@fluentui/react-icons";
import { flushSync } from "react-dom";
import "../styles/settings.css";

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
			<div className="settings-content"></div>
		</div>
	);
}
export default Settings;
