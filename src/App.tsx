import { open, save } from "@tauri-apps/plugin-dialog";
import { useEffect, useState } from "react";
import CodeEditor from "./components/CodeEditor.tsx";
import Preview from "./components/Preview.tsx";
import Toolbar from "./components/Toolbar.tsx";
import transform from "./transform.ts";
import "./App.css";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { Group, Panel, Separator } from "react-resizable-panels";

function App() {
	const [html, setHtml] = useState("");
	const [xsltText, setXsltText] = useState("");
	const [xmlText, setXmlText] = useState("");
	const [xsltPath, setXsltPath] = useState("");
	useEffect(() => {
		async function fetchTemplate() {
			const response = await fetch("/fatura.xml");
			setXmlText(await response.text());
		}
		fetchTemplate();
	}, []);

	useEffect(() => {
		if (!xsltText || !xmlText) return;

		const timerID = setTimeout(() => {
			try {
				setHtml(transform({ xmlText, xsltText }));
			} catch (error) {
				console.error(error);
			}
		}, 500);

		return () => clearTimeout(timerID);
	}, [xsltText, xmlText]);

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

		if (!filePath) return;

		const file = await readTextFile(filePath);
		setXsltText(file);
		setXsltPath(filePath);
	}

	async function onSave() {
		if (!xsltPath) return;
		await writeTextFile(xsltPath, xsltText);
	}

	async function onSaveAs() {
		const newPath = await save({
			filters: [{ name: "fatura", extensions: ["xslt", "xsl"] }],
		});

		if (!newPath) return;

		await writeTextFile(newPath, xsltText);
		setXsltPath(newPath);
	}
	return (
		<div className="page-wrapper">
			<Toolbar onOpen={onOpen} onSave={onSave} onSaveAs={onSaveAs} />

			<Group className="editor-wrapper">
				<Panel defaultSize="30" minSize="15">
					<CodeEditor xsltText={xsltText} setXsltText={setXsltText} />
				</Panel>
				<Separator className="panel-separator" />
				<Panel minSize="20">
					<Preview html={html} />
				</Panel>
			</Group>
		</div>
	);
}

export default App;
