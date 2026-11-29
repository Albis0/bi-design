import "../styles/code-editor.css";
import { Editor } from "@monaco-editor/react";

function CodeEditor({
	xsltText,
	setXsltText,
}: {
	xsltText: string;
	setXsltText: (next: string) => void;
}) {
	return (
		<div className="code-editor">
			<Editor
				language="xml"
				theme="vs-dark"
				height={"100%"}
				value={xsltText}
				onChange={(next) => setXsltText(next ?? "")}
			/>
		</div>
	);
}

export default CodeEditor;
