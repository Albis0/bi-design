import { ChevronRight24Filled } from "@fluentui/react-icons";
import "../styles/settings.css";

function Settings({
	toggleSettings,
	toggleClassName,
}: {
	toggleSettings: () => void;
	toggleClassName: string;
}) {
	return (
		<div className={`settings-wrapper  ${toggleClassName} `}>
			<div className="settings-nav">
				<ChevronRight24Filled
					className="settings-chevron"
					onClick={toggleSettings}
				/>
			</div>
			<div className="settings-content"></div>
		</div>
	);
}
export default Settings;
