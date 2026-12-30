import { afterEach, expect, test, vi } from 'vitest';
import '../src/index.ts';

const proof = 'a'.repeat(64);
const options = { endpoint: '/check', trigger: 'manual', name: 'verification' };

/**
 * Clear globals and the form after each example.
 * @returns {void}
 */
afterEach(() => {
    document.body.replaceChildren();
    vi.unstubAllGlobals();
});

/**
 * Simulate a challenge and a successful server response.
 * @returns {HTMLFormElement} Form containing the widget.
 */
function fixture() {
    vi.stubGlobal(
        'fetch',
        vi
            .fn()
            .mockResolvedValueOnce(
                Response.json({ id: 'id', type: 'javascript', ttl: 60, params: { nonce: 'test' } }),
            )
            .mockResolvedValueOnce(Response.json({ token: proof, ttl: 60 })),
    );
    const form = document.createElement('form');
    document.body.append(form);
    return form;
}

/**
 * Check reconnects and option changes without duplicate listeners.
 * @returns {Promise<void>}
 */
test('emits a proof and cleans up on disconnection', async () => {
    const form = fixture();
    const element = document.createElement('voidx-captcha');
    element.options = options;

    const ready = vi.fn();

    element.addEventListener('void-ready', ready);
    form.append(element);

    expect(await element.execute()).toBe(proof);
    expect(ready.mock.calls[0][0].detail.proof).toBe(proof);
    expect(new FormData(form).get('verification')).toBe(proof);

    element.setAttribute('action', 'signup');
    await element.updateComplete;

    expect(new FormData(form).get('verification')).toBe('');
    element.remove();
    expect(element.client).toBeUndefined();
    form.append(element);
    
    await element.updateComplete;
    expect(element.querySelectorAll('.void-widget')).toHaveLength(1);
    element.remove();
});
