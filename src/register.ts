import { VOIDXLit } from './element.js';

export { VOIDXLit };

/**
 * Register the adapter without claiming any other tag name.
 * @param name A valid custom element name containing a hyphen.
 * @returns {typeof VOIDXLit} The constructor registered for this name.
 * @throws {DOMException} If another element already owns the name.
 */
export function register(name: string): typeof VOIDXLit {
    const existing = customElements.get(name);

    if (existing) {
        if (existing === VOIDXLit || existing.prototype instanceof VOIDXLit) {
            return existing as typeof VOIDXLit;
        }
        throw new DOMException('The tag ' + name + ' is already in use.', 'NotSupportedError');
    }

    // Each tag requires its own constructor. Reserve the original for the default tag.
    const Element = name === 'voidx-captcha' ? VOIDXLit : class extends VOIDXLit {};

    customElements.define(name, Element);
    return Element;
}
