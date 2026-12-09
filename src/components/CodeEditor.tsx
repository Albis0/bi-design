import "../styles/code-editor.css";
import { Editor } from "@monaco-editor/react";

function CodeEditor({
	text,
	setText,
}: {
	text: string;
	setText: (next: string) => void;
}) {
	return (
		<div className="code-editor">
			<Editor
				language="xml"
				theme="vs-dark"
				height={"100%"}
				options={{ scrollBeyondLastLine: false }}
				value={text}
				onChange={(next) => setText(next ?? "")}
			/>
		</div>
	);
}

export default CodeEditor;
