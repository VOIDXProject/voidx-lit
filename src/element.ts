import { LitElement, html } from 'lit';
import { VOIDX as Client, type Options } from '@voidx.at/client';

/**
 * A light DOM Lit component that participates in the surrounding HTML form.
 */
export class VOIDXLit extends LitElement {
    /**
     * Reactive HTML attributes and property-only client configuration.
     * @type {import("lit").PropertyDeclarations}
     */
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

    /**
     * Same-origin endpoint for issuing and solving tasks.
     * @type {string | undefined}
     */
    declare endpoint?: string;

    /**
     * Application action.
     * @type {string | undefined}
     */
    declare action?: string;

    /**
     * Start condition.
     * @type {Options['trigger']}
     */
    declare trigger?: Options['trigger'];

    /**
     * Display mode.
     * @type {Options['appearance']}
     */
    declare appearance?: Options['appearance'];

    /**
     * Widget language.
     * @type {Options['locale']}
     */
    declare locale?: Options['locale'];

    /**
     * Colour scheme.
     * @type {Options['theme']}
     */
    declare theme?: Options['theme'];

    /**
     * Form field name.
     * @type {string | undefined}
     */
    declare name?: string;

    /**
     * Additional options, including headers and worker limits.
     * @type {Partial<Options> | undefined}
     */
    declare options?: Partial<Options>;

    /**
     * Client bound to the current render.
     * @type {Client | undefined}
     */
    client?: Client;

    /**
     * Keep native fields in the form's light DOM.
     * @returns {this} The custom element itself.
     */
    protected override createRenderRoot() {
        return this;
    }

    /**
     * Create an isolated mount point.
     * @returns {import("lit").TemplateResult} The Lit template.
     */
    protected override render() {
        return html`<div data-voidx-host></div>`;
    }

    /**
     * Restore the client when an existing element is reattached.
     * @returns {void}
     */
    override connectedCallback() {
        super.connectedCallback();
        this.requestUpdate();
    }

    /**
     * Replace a previous binding when properties change.
     * @returns {void}
     */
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

    /**
     * Remove the client before releasing its resources.
     * @returns {void}
     */
    private release() {
        const previous = this.client;
        this.client = undefined;
        previous?.destroy();
    }

    /**
     * Stop active work and remove form listeners.
     * @returns {void}
     */
    override disconnectedCallback() {
        this.release();
        super.disconnectedCallback();
    }

    /**
     * Wait for rendering before starting a challenge.
     * @returns {Promise<string>} A single-use proof.
     * @throws {Error} If the element is detached or has no endpoint.
     */
    async execute() {
        await this.updateComplete;
        if (!this.client) {
            throw new Error('VOIDX is not mounted');
        }
        return this.client.execute();
    }

    /**
     * Clear the current attempt.
     * @returns {void}
     */
    reset() {
        this.client?.reset();
    }

    /**
     * Report successful form submission.
     * @returns {void}
     */
    markVerified() {
        this.client?.markVerified();
    }
}
