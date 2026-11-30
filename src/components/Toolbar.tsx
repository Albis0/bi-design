import { FloppyDiskBackIcon, FolderOpenIcon } from "@phosphor-icons/react";
import "../styles/toolbar.css";

function Toolbar({
	onOpen,
	onSave,
	onSaveAs,
}: {
	onOpen: () => Promise<void>;
	onSave: () => Promise<void>;
	onSaveAs: () => Promise<void>;
}) {
	return (
		<div className="toolbar-wrapper">
			<button
				type="button"
				className="open-file toolbar-button"
				onClick={onOpen}
			>
				<FolderOpenIcon size={24} className="toolbar-icon" />
				<span>Aç</span>
			</button>
			<button
				type="button"
				className="save-file toolbar-button"
				onClick={onSave}
			>
				<FloppyDiskBackIcon size={24} className="toolbar-icon" />
				<span>Kaydet</span>
			</button>
			<button
				type="button"
				className="save-file toolbar-button"
				onClick={onSaveAs}
			>
				<FloppyDiskBackIcon size={24} className="toolbar-icon" />
				<span>Farklı Kaydet</span>
			</button>
		</div>
	);
}

export default Toolbar;
