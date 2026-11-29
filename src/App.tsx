import { open } from "@tauri-apps/plugin-dialog";
import { useState } from "react";
import CodeEditor from "./components/CodeEditor.tsx";
import Preview from "./components/Preview.tsx";
import Toolbar from "./components/Toolbar.tsx";

import "./App.css";
import { readTextFile } from "@tauri-apps/plugin-fs";

function App() {
	async function onOpen() {
		const filePath = await open({
			multiple: false,
			filters: [
				{
					name: "fatura",
					extensions: ["xslt", "xsl"],
				},
			],
		});

		if (!filePath) {
			return;
		}

		const file = await readTextFile(filePath);
		setHtml(file);
		console.log(file);
	}
	const [html, setHtml] = useState("");

	return (
		<div className="page-wrapper">
			<Toolbar onOpen={onOpen} />

			<div className="editor-wrapper">
				<CodeEditor />
				<Preview html={html} />
			</div>
		</div>
	);
}

export default App;
