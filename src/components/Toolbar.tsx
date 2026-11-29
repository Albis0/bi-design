import {FloppyDiskBackIcon, FolderOpenIcon} from "@phosphor-icons/react";
import "../styles/toolbar.css";

function Toolbar() {
    return (
        <div className="toolbar-wrapper">
            <button type="button" className="open-file toolbar-button">
                <FolderOpenIcon size={32} className="toolbar-icon" />
                <span>Aç</span>
            </button>
            <button type="button" className="save-file toolbar-button">
                <FloppyDiskBackIcon size={32} className="toolbar-icon" />
                <span>Kaydet</span>
            </button>
        </div>
    );
}

export default Toolbar;
