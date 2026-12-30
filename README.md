@voidx.at/lit - The Lit adapter
===============================

VOIDX is a free, open-source CAPTCHA system for protecting forms against automated
submissions. You host the widget and the verification endpoint yourself. Your server can choose
between proof of work and interactive challenges for each form.

This package registers the `<voidx-lit>` element. It renders in the light DOM so that the browser
submits its hidden fields with the surrounding form.

- Read more at [voidx.at](https://voidx.at)
- Check out our [demo](https://voidx.at/playground)

## Libraries

The [VOIDXProject organisation](https://github.com/VOIDXProject) hosts all official packages of the
VOIDX project.

- [Specification](https://github.com/VOIDXProject/voidx-specification)
- [Integration Examples](https://github.com/VOIDXProject/voidx-examples)

### Frontend

- JavaScript Core: [@voidx.at/client](https://github.com/VOIDXProject/voidx-client)
- Lit: [@voidx.at/lit](https://github.com/VOIDXProject/voidx-lit) — **← You're here**
- React: [@voidx.at/react](https://github.com/VOIDXProject/voidx-react)
- Vue 3: [@voidx.at/vue](https://github.com/VOIDXProject/voidx-vue)
- Web Component: [@voidx.at/webc](https://github.com/VOIDXProject/voidx-webc)

### Backend

- TypeScript: [@voidx.at/server](https://github.com/VOIDXProject/voidx-server)
    - Adonis: [@voidx.at/adonis](https://github.com/VOIDXProject/voidx-adonis)
- PHP: [voidx.at/server](https://github.com/VOIDXProject/voidx-php)
    - Laravel: [voidx.at/laravel](https://github.com/VOIDXProject/voidx-laravel)
    - OctoberCMS: [RatMD.VoidX](https://github.com/VOIDXProject/voidx-octobercms)
    - WordPress: [voidx](https://github.com/VOIDXProject/voidx-wordpress)
- Python: [voidx-server](https://github.com/VOIDXProject/voidx-python)
    - Django: [django-voidx](https://github.com/VOIDXProject/voidx-django)
    - Django CMS: [djangocms-voidx](https://github.com/VOIDXProject/voidx-djangocms)
    - Wagtail: [wagtail-voidx](https://github.com/VOIDXProject/voidx-wagtail)
- Rust: [voidx-server](https://github.com/VOIDXProject/voidx-rust)

## Requirements

- **Usage** — Lit 3, `@voidx.at/client` 0.1.x, HTTPS or localhost and a same-origin verification endpoint.
- **Development** — Node.js 22.12 or later and npm. Check out the client alongside this package as `../client`.

## Installation

Build the client first, then the adapter. Run these commands from the adapter directory.

```sh
npm --prefix ../client ci
npm --prefix ../client run build
npm ci
npm run build
```

In your application, install the two local packages and the required framework peers.

```sh
npm install /path/to/voidx/_frontend/client /path/to/voidx/_frontend/lit lit
```

## Usage

```ts
import { html, render } from 'lit';
import '@voidx.at/lit';
import '@voidx.at/lit/style.css';

const options = { endpoint: '/void/challenge', action: 'contact' };
render(html`
    <form action="/contact" method="post">
        <voidx-lit .options=${options} trigger="click" appearance="checkbox"></voidx-lit>
        <button type="submit">Send</button>
    </form>
`, document.body);
```

Use the `.options` property for headers, callbacks and worker limits. Assign a new object when
the settings change. Individual attributes such as `endpoint` and `trigger` take precedence.
Listen for `void-ready` to read `event.detail.proof` or `void-statechange` for state changes.
The element exposes the controls described below.

### Form integration

The server must check the `void` token and `void_website` honeypot for the expected action.
A ready token still requires server verification. With `trigger="manual"`, await `execute()`
before submitting. Call `reset()` to start again or `markVerified()` after server acceptance.

Choose `widget`, `compact`, `checkbox`, `inline` or `invisible` for the appearance.
Use `locale` for English or German and `theme` for automatic, light or dark mode.

### Optional Rust module

Serve the client's `dist/voidx.wasm` and `dist/NOTICE.md` on your origin. Enable Argon2id on
the server and explicitly opt in on the client using the following settings.

`element.options = { ...element.options, wasm: true, wasmUrl: '/assets/voidx.wasm' }`

## Documentation

See the [VOIDX documentation](https://voidx.at/docs) for configuration and server verification.

## Testing

Run these commands after installing the dependencies and building the client.
The Vitest suite exercises the built adapter in a simulated browser environment.

```sh
npm run typecheck
npm test
```

## Copyright & License

VOIDX and all official packages are completely free to use and will never be paid software.

Published under the [MIT License](./LICENSE.md).

Copyright © 2021 - 2026 Sam <sam@rat.md> (https://rat.md)

_rat.md is an OpenSource initiative by pytesNET._
