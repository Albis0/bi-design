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

    const xsltError = xsltDoc.querySelector("parsererror")
    if (xsltError) {
        const detail = xsltError.querySelector("div")?.textContent.trim()
        const message = detail?.split("{http://www.w3.org/1999/XSL/Transform}").join("")
        .replace(/^error on line (\d+) at column (\d+):\s*/i, "$1:$2 · ")
        .replace("Unexpected closing tag:", "Kapanış etiketi uyuşmuyor:")
        throw new Error(`XSLT: ${message}`)
    }
    const xmlError = xsltDoc.querySelector("parsererror")
    if (xmlError) {
        const detail = xmlError.querySelector("div")?.textContent.trim()
        const message = detail?.split("{http://www.w3.org/1999/XSL/Transform}").join("")
        .replace(/^error on line (\d+) at column (\d+):\s*/i, "$1:$2 · ")
        .replace("Unexpected closing tag:", "Kapanış etiketi uyuşmuyor:")
        throw new Error(`XML: ${message}`)
    }

    const processor = new XSLTProcessor();
    processor.importStylesheet(xsltDoc);
    const resultDoc = processor.transformToDocument(xmlDoc);

    return resultDoc.documentElement.outerHTML;
}

export default transform;
