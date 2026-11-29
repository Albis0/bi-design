import "../styles/preview.css";

function Preview({ html }: { html: string }) {
	return (
		<iframe title="html" srcDoc={html} className="preview-iframe"></iframe>
	);
}

export default Preview;
