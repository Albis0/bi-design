import {
	CodeBlock24Regular,
	FolderOpen24Regular,
	Save24Regular,
	SaveEdit24Regular,
	Settings24Filled,
} from "@fluentui/react-icons";
import "../styles/toolbar.css";

function Toolbar({
	onOpen,
	onSave,
	onSaveAs,
	onOpenXml,
	toggleSettings,
}: {
	onOpen: () => Promise<void>;
	onSave: () => Promise<void>;
	onSaveAs: () => Promise<void>;
	onOpenXml: () => Promise<void>;
	toggleSettings: () => void;
}) {
	return (
		<div className="toolbar-wrapper">
			<div className="toolbar-left">
				<button
					type="button"
					className="open-file toolbar-button"
					onClick={onOpen}
				>
					<FolderOpen24Regular className="toolbar-icon" />
					<span>Aç</span>
				</button>
				<button
					type="button"
					className="save-file toolbar-button"
					onClick={onSave}
				>
					<Save24Regular className="toolbar-icon" />
					<span>Kaydet</span>
				</button>
				<button
					type="button"
					className="save-file toolbar-button"
					onClick={onSaveAs}
				>
					<SaveEdit24Regular className="toolbar-icon" />
					<span>Farklı Kaydet</span>
				</button>
				<button
					type="button"
					className="save-file toolbar-button"
					onClick={onOpenXml}
				>
					<CodeBlock24Regular className="toolbar-icon" />
					<span>xml Aç</span>
				</button>
			</div>
			<div className="toolbar-right">
				<button
					type="button"
					className="toolbar-button"
					onClick={toggleSettings}
				>
					<Settings24Filled className="toolbar-icon" />
				</button>
			</div>
		</div>
	);
}

export default Toolbar;
