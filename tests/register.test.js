import { expect, test } from 'vitest';
import { register } from '../src/register.ts';
import { VOIDXLit } from '../src/element.ts';

/** Check that manual registration leaves the default name available. */
test('registers multiple independent names without side effects', () => {
    expect(customElements.get('voidx-captcha')).toBeUndefined();

    const First = register('custom-name');
    const Second = register('other-name');

    expect(register('custom-name')).toBe(First);
    expect(Second).not.toBe(First);
    expect(document.createElement('custom-name')).toBeInstanceOf(VOIDXLit);
    expect(document.createElement('other-name')).toBeInstanceOf(Second);
    expect(customElements.get('voidx-captcha')).toBeUndefined();
});

/** Preserve existing elements and let the browser validate names. */
test('rejects conflicting and invalid names', () => {
    class Other extends HTMLElement {}
    customElements.define('taken-name', Other);

    expect(() => register('taken-name')).toThrow(DOMException);
    expect(customElements.get('taken-name')).toBe(Other);
    expect(() => register('invalid')).toThrow(DOMException);
});
