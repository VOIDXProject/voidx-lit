@voidx.at/lit - The Lit adapter
===============================

VOIDX is a free, open-source CAPTCHA system for protecting forms against automated submissions. You 
host the widget and the verification endpoint yourself. Your server can choose between proof of work 
and interactive challenges for each form.

The Lit adapter registers `<voidx-captcha>` and renders its fields in the light DOM so the browser 
submits them with the surrounding form.

- Read more at [voidx.at](https://voidx.at)
- Check out our [playground](https://voidx.at/playground)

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

- Node/Deno: [@voidx.at/server](https://github.com/VOIDXProject/voidx-server)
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

Use a browser with Web Workers and Web Crypto over HTTPS or localhost. Serve the VOIDX
endpoint from the same origin as your form.

- **Usage** — Lit 3 and `@voidx.at/client` 0.1.x as a peer dependency.
- **Development** — Node.js 24+ and npm.

## Installation

Install the adapter and the VOIDX client in your Lit application.

```sh
npm install @voidx.at/client @voidx.at/lit
```

## Usage

The adapter imports `@voidx.at/client` for you. Place the widget inside your form.

```ts
import { html, render } from 'lit';
import '@voidx.at/lit';
import '@voidx.at/lit/style.css';

const options = { endpoint: '/void/challenge', action: 'contact' };
render(html`
    <form action="/contact" method="post">
        <voidx-captcha .options=${options} trigger="click" appearance="checkbox"></voidx-captcha>
        <button type="submit">Send</button>
    </form>
`, document.body);
```

For a custom tag, import `register` from `@voidx.at/lit/register` instead of the main entry
point and call `register('custom-name')`.

Before processing the form, verify the `void` token and `void_website` honeypot on the server
for the `contact` action.

### Browser without a bundler

Copy `voidx-lit.js` and `style.css` from the package’s `dist/` directory to `/assets/`.
The browser module includes the client. Serve the 
[Lit core bundle](https://lit.dev/docs/getting-started/#use-bundles) at the URL below.

```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="/assets/style.css" />
    <script type="importmap">
        { "imports": { "lit": "/assets/lit-core.min.js" } }
    </script>
    <script type="module" src="/assets/voidx-lit.js"></script>
</head>
<body>
    <voidx-captcha endpoint="/void/challenge" action="contact" trigger="click"></voidx-captcha>
</body>
</html>
```

## Documentation

The client includes an optional Rust module for Argon2id via WebAssembly. See the
[VOIDX documentation](https://voidx.at/docs) for setup, widget options and events.

## Testing

Run the type checks and Vitest suite from the package directory.

```sh
npm ci
npm run typecheck
npm test
```

## Copyright & License

VOIDX and all official packages are completely free to use and will never be paid software.

Published under the [MIT License](./LICENSE.md).  \
Copyright © 2021 - 2026 Sam <sam@rat.md> (https://rat.md)

_rat.md is an OpenSource initiative by pytesNET._
