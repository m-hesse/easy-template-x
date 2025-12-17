import { PluginContent } from '../pluginContent';
export interface RawXmlMultiParagraphContent extends PluginContent {
    _type: 'rawXmlMultiParagraph';
    xml: string[];
    replaceParagraph?: boolean;
}
