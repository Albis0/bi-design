function transform({
	xmlText,
	xsltText,
}: {
	xmlText: string;
	xsltText: string;
}) {
	const parser = new DOMParser();
	const xsltDoc = parser.parseFromString(xsltText, "application/xml");
	const xmlDoc = parser.parseFromString(xmlText, "application/xml");

	const processor = new XSLTProcessor();
	processor.importStylesheet(xsltDoc);
	const resultDoc = processor.transformToDocument(xmlDoc);

	return resultDoc.documentElement.outerHTML;
}

export default transform;
