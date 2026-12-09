import "../styles/code-editor.css";
import { Editor } from "@monaco-editor/react";

function CodeEditor({
	text,
	setText,
	theme,
}: {
	text: string;
	setText: (next: string) => void;
	theme: string;
}) {
	return (
		<div className="code-editor">
			<Editor
				language="xml"
				theme={theme === "dark" ? "vs-dark" : "vs-light"}
				height={"100%"}
				options={{ scrollBeyondLastLine: false }}
				value={text}
				onChange={(next) => setText(next ?? "")}
			/>
		</div>
	);
}

export default CodeEditor;
