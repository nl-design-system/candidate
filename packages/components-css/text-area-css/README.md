<!-- @license CC0-1.0 -->

# Text Area CSS

The Textarea component is a multi-line text input that allows users to enter and edit larger amounts of plain text. It's ideal for collecting free-form information, such as comments, feedback, descriptions, or messages.

## Installation

Using npm

```shell
npm install @nl-design-system-candidate/text-area-css
```

Using pnpm

```shell
pnpm add @nl-design-system-candidate/text-area-css
```

Using yarn

```shell
yarn add @nl-design-system-candidate/text-area-css
```

If you use a CDN, you can import the CSS like this:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@nl-design-system-candidate/text-area-css/dist/text-area.css"
/>
```

If you don't use a CDN, you can import the CSS from `node_modules/`:

```html
<link rel="stylesheet" href="node_modules/@nl-design-system-candidate/text-area-css/dist/text-area.css" />
```

If you use CSS imports from JavaScript:

```js
import '@nl-design-system-candidate/text-area-css/dist/text-area.css';
```

If you use SCSS:

```scss
@use '@nl-design-system-candidate/text-area-css/forward.scss';
```

## CSS classes

| name                         | description                                                             |
| ---------------------------- | ----------------------------------------------------------------------- |
| `.nl-text-area`              | The main class. Use it on a `<textarea>` element.                       |
| `.nl-text-area__placeholder` | Placeholder styling for an element that is not a `<textarea>`.          |
| `.nl-text-area--invalid`     | Invalid state. Combine it with `aria-invalid="true"`.                   |
| `.nl-text-area--disabled`    | Disabled state. `<textarea disabled>` gets this styling automatically.  |
| `.nl-text-area--read-only`   | Read-only state. `<textarea readonly>` gets this styling automatically. |

Do not combine `--invalid` with `--disabled`, and do not combine `--disabled` with `--read-only`.

## HTML classes

Use `nl-html--text-area` on a container to style `<textarea>` elements without component classes. The states are
detected automatically:

| detected via            | styling       |
| ----------------------- | ------------- |
| `[aria-invalid="true"]` | `--invalid`   |
| `:user-invalid`         | `--invalid`   |
| `[readonly]`            | `--read-only` |
| `:disabled`             | `--disabled`  |

```html
<div class="nl-html--text-area">
  <label for="description">Description</label>
  <textarea id="description" name="description"></textarea>
</div>
```

## SCSS mixins

| name                                   | description                                                                                                             |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `nl-text-area`                         | Styles for the text area                                                                                                |
| `nl-text-area__placeholder`            | Styles for the placeholder                                                                                              |
| `nl-text-area--hover`                  | Styles for the hover state                                                                                              |
| `nl-text-area--focus-visible`          | Styles for the focus-visible state                                                                                      |
| `nl-text-area--invalid`                | Styles for the invalid state                                                                                            |
| `nl-text-area--read-only`              | Styles for the read-only state                                                                                          |
| `nl-text-area--disabled`               | Styles for the disabled state                                                                                           |
| `nl-text-area--forced-colors`          | Styles for Forced Colors mode: shows the state border as a real border, because Forced Colors mode removes `box-shadow` |
| `nl-text-area--forced-colors-disabled` | Styles for the disabled state in Forced Colors mode                                                                     |

## Usage

Always link the Text Area to a label.

```html
<label for="description">Description</label>
<textarea id="description" class="nl-text-area" name="description"></textarea>
```

### Placeholder

Use `::placeholder` for a `<textarea>`, or use `.nl-text-area__placeholder` when styling a separate placeholder element.

```html
<label for="description">Description</label>
<textarea id="description" class="nl-text-area" name="description" placeholder="Describe what happened"></textarea>
```

### Invalid

```html
<label for="description">Description</label>
<p id="description-error">Enter a description.</p>
<textarea
  id="description"
  class="nl-text-area nl-text-area--invalid"
  name="description"
  aria-describedby="description-error"
  aria-invalid="true"
></textarea>
```

### SCSS usage

Import the mixins via `forward` (Sass internally uses `_forward.scss`) and use them in your own SCSS:

```scss
@use '@nl-design-system-candidate/text-area-css/forward.scss' as text-area;

.example-text-area {
  @include text-area.nl-text-area;
}

.example-text-area:disabled {
  @include text-area.nl-text-area--disabled;
}
```

Depending on the tools used, it may be necessary to configure Sass with `loadPaths` so that
`@nl-design-system-candidate/text-area-css` can be found in the `node_modules` folder.
See [Configuring Sass with `loadPaths`](https://github.com/nl-design-system/candidate/tree/main/packages/components-css#configuring-sass-with-loadpaths) for more information.

## Design Tokens

All NL Design System components are white label. Use Text Area design tokens to ensure it matches your brand styles. For more information about design tokens, see
[https://nldesignsystem.nl/handboek/huisstijl/design-tokens/](https://nldesignsystem.nl/handboek/huisstijl/design-tokens/).

See [nldesignsystem.nl/text-area/#design-tokens](https://nldesignsystem.nl/text-area/#design-tokens) for a full overview of the Text Area tokens. These tokens can be found in the tokens package [`@nl-design-system-candidate/text-area-tokens`](https://www.npmjs.com/package/@nl-design-system-candidate/text-area-tokens).

## Other implementations

Want to use Text Area with React? Follow the instructions described in the React package
[`@nl-design-system-candidate/text-area-react`](https://www.npmjs.com/package/@nl-design-system-candidate/text-area-react).

Want to use Text Area with other frameworks or vanilla JavaScript? The React component is based on the CSS package
[`@nl-design-system-candidate/text-area-css`](https://www.npmjs.com/package/@nl-design-system-candidate/text-area-css).

## Figma, Storybook and more

Read more about the Text Area in Dutch and find links to other resources like Figma and Storybook on [https://nldesignsystem.nl/text-area](https://nldesignsystem.nl/text-area).
