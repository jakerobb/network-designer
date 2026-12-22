# Network designer

Draws a network: buildings, floors and rooms, the racks in them, and the equipment in the racks, to scale. It runs on
[jakerobb.dev](https://jakerobb.dev). It's a work in progress: it shows a built-in example, and can't edit or save one yet.

## Development

Needs the Node version in `.nvmrc`.

```bash
npm install
npm run dev     # http://localhost:5173
npm test
npm run lint
npm run build   # typechecks, then writes the published files to dist/
```

The example is in `src/designer/inventory-context.tsx`. This repository is public, so don't put a real floor plan in it.

## How a page uses it

The build is a JavaScript module, `remote.js`, that a page loads while it's running. The app and the site are built and
released separately, and don't share any code.

```js
const {mount} = await import("https://apps.jakerobb.dev/network-designer/live/remote.js");
const unmount = await mount(element);
```

- `mount(element)` draws the app inside `element`, and resolves to a function that removes it.
- `remote.js` loads its own stylesheet. All its class names are generated, so they can't clash with the page's.
- It relies on the page for fonts, headings and Tailwind's base styles. `src/dev.css` is a copy of those, for development.

Changing `mount` can break the site, because the site picks up a new version of the app without being rebuilt.

## Publishing

`publish.yml` uploads the build to a Cloudflare R2 bucket, in one of two channels:

- **beta:** on every push to `main`. Used by the beta site.
- **live:** when the workflow is run by hand with `live` chosen. Used by jakerobb.dev.

It's off until the repository has the variable `R2_ENDPOINT` and the secrets `R2_ACCESS_KEY_ID` and
`R2_SECRET_ACCESS_KEY`. The bucket is set up in Terraform, in
[homelab](https://github.com/jakerobb/homelab/blob/main/terraform/cloudflare/jakerobb-dev-site.tf).

## License

[AGPL-3.0](LICENSE)
