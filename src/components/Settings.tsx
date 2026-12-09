import { ChevronRight24Filled } from "@fluentui/react-icons";
import "../styles/settings.css";

function Settings({
	toggleSettings,
	classNames,
}: {
	toggleSettings: () => void;
	classNames: string;
}) {
	return (
		<div className={classNames}>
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
