import "../styles/previewNavbar.css";

function PreviewNavbar({activeTab, setActiveTab, docError}: {activeTab: string; setActiveTab: (next: string) => void; docError: string}) {
    return (
        <div className="tabs">
            <div className="tabs-left">
                <button
                    type="button"
                    className={activeTab === "preview" ? "panel-button active" : "panel-button"}
                    onClick={() => {
                        setActiveTab("preview");
                    }}
                >
                    Önizleme
                </button>
                <button type="button" className={activeTab === "xml" ? "panel-button active" : "panel-button"} onClick={() => setActiveTab("xml")}>
                    xml
                </button>
            </div>
            <div className="tabs-right">
                <span className="errorLine">{docError}</span>
            </div>
        </div>
    );
}

export default PreviewNavbar;
