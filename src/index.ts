import { VOIDXLit, register } from './register.js';

export { VOIDXLit };

declare global {
    interface HTMLElementTagNameMap {
        'voidx-captcha': VOIDXLit;
    }
}

if (typeof customElements !== 'undefined' && !customElements.get('voidx-captcha')) {
    register('voidx-captcha');
}
