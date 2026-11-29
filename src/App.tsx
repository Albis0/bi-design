import CodeEditor from "./components/CodeEditor.tsx";
import Preview from "./components/Preview.tsx";
import Toolbar from "./components/Toolbar.tsx";

import './App.css'

function App() {
    return <div className="page-wrapper">
        <Toolbar />

        <div className="editor-wrapper">
            <CodeEditor/>
            <Preview/>  
        </div>
    </div>;
}

export default App;
