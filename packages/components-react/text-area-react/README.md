<!-- @license CC0-1.0 -->

# Text Area React

The Textarea component is a multi-line text input that allows users to enter and edit larger amounts of plain text. It's ideal for collecting free-form information, such as comments, feedback, descriptions, or messages.

## Installation

Using npm

```shell
npm install @nl-design-system-candidate/text-area-react
```

Using pnpm

```shell
pnpm add @nl-design-system-candidate/text-area-react
```

Using yarn

```shell
yarn add @nl-design-system-candidate/text-area-react
```

## Usage

With built-in CSS:

```jsx
import { TextArea } from '@nl-design-system-candidate/text-area-react/css';

<TextArea id="description" name="description" />;
```

Only the React component. You still need to import the CSS separately:

```jsx
import { TextArea } from '@nl-design-system-candidate/text-area-react';

<TextArea id="description" name="description" />;
```

### Always link a label

Give the `TextArea` an `id` and link a label to it via `htmlFor`, so the text area has an accessible name.

```jsx
<label htmlFor="description">Description</label>
<TextArea id="description" name="description" />
```

### Invalid

Use `invalid` to show the invalid state. It also sets `aria-invalid="true"`. Link the error message via
`aria-describedby`.

```jsx
<label htmlFor="description">Description</label>
<p id="description-error">Enter a description.</p>
<TextArea id="description" name="description" aria-describedby="description-error" invalid />
```

Only use `aria-invalid` without `invalid` when you need to manage the accessible invalid state separately from the
visual state, for example `aria-invalid="grammar"`.

### Disabled and read-only

Use `disabled` for a text area that cannot be used, and `readOnly` for a value that can be read and copied but not
changed.

Use `required` to expose the required state with `aria-required` without enabling native browser validation. Set
`htmlRequired` when you also want the browser to enforce the value using the HTML `required` attribute. You can use
both props together.

## Props

| Prop           | Description                                                                            | Type                       | Default  |
| -------------- | -------------------------------------------------------------------------------------- | -------------------------- | -------- |
| `invalid`      | Shows the invalid state and sets `aria-invalid="true"`. Don't combine with `disabled`. | `boolean`                  | —        |
| `disabled`     | Disables the text area and adds the `--disabled` class.                                | `boolean`                  | —        |
| `readOnly`     | Makes the value read-only and adds the `--read-only` class.                            | `boolean`                  | —        |
| `required`     | Sets `aria-required` without enabling native browser constraint validation.            | `boolean`                  | —        |
| `htmlRequired` | Sets the native HTML `required` attribute to enable browser constraint validation.     | `boolean`                  | —        |
| `dir`          | Text direction. Defaults to `auto`.                                                    | `'auto' \| 'ltr' \| 'rtl'` | `'auto'` |

In addition to the props above, `TextArea` accepts all standard HTML attributes of a `<textarea>` element (such as
`id`, `name`, `value`, `placeholder`, `rows`, `cols`, `maxLength` and `autoComplete`) and forwards a `ref` to the
underlying `<textarea>` element.

## Design Tokens

All NL Design System components are white label. Use Text Area design tokens to ensure it matches your brand styles.

See [nldesignsystem.nl/text-area/#design-tokens](https://nldesignsystem.nl/text-area/#design-tokens) for a full overview
of the Text Area tokens.

## Other implementations

Want to use Text Area without React? Use the CSS and HTML described in the CSS package
[`@nl-design-system-candidate/text-area-css`](https://www.npmjs.com/package/@nl-design-system-candidate/text-area-css).

## Figma, Storybook and more

Read more about the Text Area in Dutch and find links to other resources like Figma and Storybook on
[https://nldesignsystem.nl/text-area](https://nldesignsystem.nl/text-area).
