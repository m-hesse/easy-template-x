import { ScopeData } from "src/compilation/scopeData";
import { Tag } from "src/compilation/tag";
import { TemplatePlugin } from "src/plugins/templatePlugin";
export declare class RawXmlMultiPlugin extends TemplatePlugin {
    readonly contentType = "rawXmlMultiParagraph";
    simpleTagReplacements(tag: Tag, data: ScopeData): void;
}
