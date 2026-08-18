import type {IOptionsHTMLElement} from "./types.ts";

function createElement<K extends keyof HTMLElementTagNameMap>(
    tagName: K,
    options?: IOptionsHTMLElement<HTMLElementTagNameMap[K]>
): HTMLElementTagNameMap[K] {
    const element = document.createElement(tagName);
    if (options) {
        const {root, ...htmlProps} = options;
        Object.assign(element, htmlProps);

        if (root) {
            root.append(element);
        }
    }
    return element;
}

export default createElement;