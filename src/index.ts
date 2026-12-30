import { LitElement, html } from 'lit';
import { VOIDX as Client, type Options } from '@voidx.at/client';

/** A light DOM Lit component that participates in the surrounding HTML form. */
export class VOIDXLit extends LitElement {
    /** Reactive HTML attributes and property-only client configuration. */
    static override properties = {
        endpoint: { type: String },
        action: { type: String },
        trigger: { type: String },
        appearance: { type: String },
        locale: { type: String },
        theme: { type: String },
        name: { type: String },
        options: { attribute: false },
    };

    /** Same-origin endpoint for issuing and solving tasks. */
    declare endpoint?: string;
    /** Application action. */
    declare action?: string;
    /** Start condition. */
    declare trigger?: Options['trigger'];
    /** Display mode. */
    declare appearance?: Options['appearance'];
    /** Widget language. */
    declare locale?: Options['locale'];
    /** Colour scheme. */
    declare theme?: Options['theme'];
    /** Form field name. */
    declare name?: string;
    /** Additional options, including headers and worker limits. */
    declare options?: Partial<Options>;
    /** Client bound to the current render. */
    client?: Client;

    /** Keep native fields in the form's light DOM.
     * @returns The custom element itself.
     */
    protected override createRenderRoot() {
        return this;
    }

    /** Create an isolated mount point.
     * @returns The Lit template.
     */
    protected override render() {
        return html`<div data-voidx-host></div>`;
    }

    /** Restore the client when an existing element is reattached. */
    override connectedCallback() {
        super.connectedCallback();
        this.requestUpdate();
    }

    /** Replace a previous binding when properties change. */
    protected override updated() {
        this.release();
        const options = { ...this.options };
        for (const key of [
            'endpoint',
            'action',
            'trigger',
            'appearance',
            'locale',
            'theme',
            'name',
        ] as const) {
            if (this[key] != null) {
                Object.assign(options, { [key]: this[key] });
            }
        }
        if (!this.isConnected || !options.endpoint) {
            return;
        }

        const client = new Client({ ...options, endpoint: options.endpoint });
        this.client = client;
        /** Report state and token changes across component boundaries.
         * @param state Current state.
         * @param proof Current server token.
         */
        client.on('statechange', (state, proof) => {
            if (this.client !== client) {
                return;
            }
            for (const event of ['statechange', state]) {
                this.dispatchEvent(
                    new CustomEvent('void-' + event, {
                        bubbles: true,
                        composed: true,
                        detail: { state, proof },
                    }),
                );
            }
        });
        client.mount(this.querySelector<HTMLElement>('[data-voidx-host]')!);
    }

    /** Remove the client before releasing its resources. */
    private release() {
        const previous = this.client;
        this.client = undefined;
        previous?.destroy();
    }

    /** Stop active work and remove form listeners. */
    override disconnectedCallback() {
        this.release();
        super.disconnectedCallback();
    }

    /** Wait for rendering before starting a challenge.
     * @returns A single-use proof.
     * @throws Error When no endpoint is configured or the element is detached.
     */
    async execute() {
        await this.updateComplete;
        if (!this.client) {
            throw new Error('VOIDX is not mounted');
        }
        return this.client.execute();
    }

    /** Clear the current attempt. */
    reset() {
        this.client?.reset();
    }

    /** Report successful form submission. */
    markVerified() {
        this.client?.markVerified();
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'voidx-lit': VOIDXLit;
    }
}

if (typeof customElements !== 'undefined' && !customElements.get('voidx-lit')) {
    customElements.define('voidx-lit', VOIDXLit);
}
