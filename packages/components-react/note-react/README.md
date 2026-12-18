<!-- @license CC0-1.0 -->

# Note React

An explanation or remark that requires extra attention regarding the content of a page.

## Installation

Using npm

```shell
npm install @nl-design-system-candidate/note-react
```

Using pnpm

```shell
pnpm add @nl-design-system-candidate/note-react
```

Using yarn

```shell
yarn add @nl-design-system-candidate/note-react
```

## Usage

With built-in CSS:

```jsx
import { Note } from '@nl-design-system-candidate/note-react/css';

<Note purpose="info">The city office is closed on Mondays.</Note>;
```

Only the React component. You still need to import the CSS separately:

```jsx
import { Note } from '@nl-design-system-candidate/note-react';

<Note purpose="info">The city office is closed on Mondays.</Note>;
```

### Purpose

`purpose` sets the colors of the Note: `info` (default), `error`, `success`, `warning`, `accent-1`, `accent-2` or `accent-3`.

```jsx
<Note purpose="warning">In summer it takes longer before your passport is ready.</Note>
```

The purpose must also be clear from the text of the Note, not only from its color or icon.

The root element has `role="note"`. The Note is not a live region: use it for content that is part of the
page, not for messages that appear after an action of the user.

### With a heading

Use `heading` together with `headingLevel`. One is not allowed without the other. `headingLevel` is a number, so it
can be calculated from the surrounding content. Values outside 1 to 6 are clamped to the nearest valid level.

```jsx
<Note purpose="info" heading="Opening hours" headingLevel={2}>
  The city office is closed on Mondays.
</Note>
```

The header is optional. A heading may also be placed in `children`, for example when the content comes from a rich
text editor. Use `header` for other content above the body; it is rendered after the `heading`.

### With an icon

Use `icon` for an optional icon before the content.
Hide a decorative icon from assistive technology.

```jsx
import { Icon } from '@example/icon-react';
import { IconAlertTriangle } from '@example/icons';

<Note
  purpose="warning"
  heading="Apply for your passport in good time"
  headingLevel={2}
  icon={
    <Icon>
      <IconAlertTriangle />
    </Icon>
  }
>
  In summer it takes longer before your passport is ready.
</Note>;
```

## Props

| Prop           | Description                                                                       | Type                                                                                    | Default  |
| -------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------- |
| `purpose`      | The purpose of the Note. Sets the colors.                                         | `'info' \| 'error' \| 'success' \| 'warning' \| 'accent-1' \| 'accent-2' \| 'accent-3'` | `'info'` |
| `heading`      | Content of the heading, rendered as a Heading component. Requires `headingLevel`. | `ReactNode`                                                                             | —        |
| `headingLevel` | Level of the heading, from `1` to `6`. Requires `heading`.                        | `number`                                                                                | —        |
| `header`       | Content of the header, after the `heading`.                                       | `ReactNode`                                                                             | —        |
| `children`     | Content of the body: the text of the Note.                                        | `ReactNode`                                                                             | —        |
| `icon`         | Content of the optional icon element, shown before the content.                   | `ReactNode`                                                                             | —        |

In addition to the props above, `Note` accepts all standard HTML attributes of a `<div>` element, applied to the
root element, and forwards a `ref` to the underlying root `<div>` element.

The package also exports `PURPOSES`, the list of allowed values for `purpose`.

## Design Tokens

All NL Design System components are white label. Use Note design tokens to ensure it matches your brand styles. For more information about design tokens, see
[https://nldesignsystem.nl/handboek/huisstijl/design-tokens/](https://nldesignsystem.nl/handboek/huisstijl/design-tokens/).

See [nldesignsystem.nl/note/#design-tokens](https://nldesignsystem.nl/note/#design-tokens) for a full overview of the Note tokens. These tokens can be found in the tokens package [`@nl-design-system-candidate/note-tokens`](https://www.npmjs.com/package/@nl-design-system-candidate/note-tokens).

## Other implementations

Want to use Note without React? Use the CSS and HTML described in the CSS package
[`@nl-design-system-candidate/note-css`](https://www.npmjs.com/package/@nl-design-system-candidate/note-css).

## Figma, Storybook and more

Read more about the Note in Dutch and find links to other resources like Figma and Storybook on [https://nldesignsystem.nl/note](https://nldesignsystem.nl/note).
