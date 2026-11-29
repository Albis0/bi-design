import {FloppyDiskBackIcon, FolderOpenIcon} from "@phosphor-icons/react";
import "../styles/toolbar.css";

function Toolbar() {
    return (
        <div className="toolbar-wrapper">
            <div className="open-file">
                <FolderOpenIcon size={32} className=" toolbar-icon" />
                <span>Aç</span>
            </div>
            <div className="save-file">
                <FloppyDiskBackIcon size={32} className=" toolbar-icon" />
                <span>Kaydet</span>
            </div>
        </div>
    );
}

export default Toolbar;
