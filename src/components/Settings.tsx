import {
	ChevronRight24Filled,
	WeatherMoon20Filled,
	WeatherSunny20Filled,
} from "@fluentui/react-icons";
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
		setTheme(theme === "dark" ? "light" : "dark");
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
