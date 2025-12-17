import { TemplateHandler } from "src/templateHandler";
import { describe, expect, it } from "vitest";
import { readFixture } from "./fixtureUtils";

describe('raw xml multi fixture', () => {

    it("inserts raw xml content into textNode", async () => {

        const template = readFixture("simple.docx");

        const data = {
            // insert a smiley icon (single element check)
            simple_prop: {
                _type: 'rawXmlMultiParagraph',
                xml: ['<w:sym w:font="Wingdings" w:char="F04A"/>']
            }
        };

        const handler = new TemplateHandler();
        
        const doc = await handler.process(template, data);

        const docXml = await handler.getXml(doc);
        expect(docXml).toMatchSnapshot();
    });

    it("inserts raw xml content into paragrafNode", async () => {

        const template = readFixture("simple.docx");

        const data = {
            // insert multiple paragraphs
            simple_prop: {
                _type: 'rawXmlMultiParagraph',
                xml: [
                    '<w:p><w:r><w:t>Paragraph 1</w:t></w:r></w:p>',
                    '<w:p><w:r><w:t>Paragraph 2</w:t></w:r></w:p>'
                ],
                replaceParagraph: true
            }
        };

        const handler = new TemplateHandler();
        
        const doc = await handler.process(template, data);

        const docXml = await handler.getXml(doc);
        expect(docXml).toMatchSnapshot();
    });

    it("works inside a loop", async () => {
        
        const template = readFixture("loop - simple.docx");

        const data = {
            loop_prop: [
                {
                    simple_prop: {
                        _type: 'rawXmlMultiParagraph',
                        xml: ['<w:p><w:r><w:t>Repl 1</w:t></w:r></w:p>'],
                        replaceParagraph: true
                    }
                },
                {
                    simple_prop: {
                        _type: 'rawXmlMultiParagraph',
                        xml: ['<w:p><w:r><w:t>Repl 2</w:t></w:r></w:p>'],
                        replaceParagraph: true
                    }
                }
            ]
        };

        const handler = new TemplateHandler();
        
        const doc = await handler.process(template, data);

        const docXml = await handler.getXml(doc);
        expect(docXml).toMatchSnapshot();
    });

    it("works inside a content loop (same line) with replaceParagraph", async () => {
        
        const template = readFixture("loop - same line.docx");

        const data = {
            loop_prop: [
                {
                    simple_prop: {
                        _type: 'rawXmlMultiParagraph',
                        xml: ['<w:p><w:r><w:t>Repl 1</w:t></w:r></w:p>'],
                        replaceParagraph: true
                    }
                }
            ]
        };

        const handler = new TemplateHandler();
        
        // This is expected to fail or behave unexpectedly if my hypothesis is correct
        const doc = await handler.process(template, data);

        const docXml = await handler.getXml(doc);
        expect(docXml).toMatchSnapshot();
    });
});
