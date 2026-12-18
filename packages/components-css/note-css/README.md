<!-- @license CC0-1.0 -->

# Note CSS

An explanation or remark that requires extra attention regarding the content of a page.

## Installation

Using npm

```shell
npm install @nl-design-system-candidate/note-css
```

Using pnpm

```shell
pnpm add @nl-design-system-candidate/note-css
```

If you use a CDN, you can import the CSS like this:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@nl-design-system-candidate/note-css/dist/note.css" />
```

If you don't use a CDN, you can import the CSS from `node_modules/`:

```html
<link rel="stylesheet" href="node_modules/@nl-design-system-candidate/note-css/dist/note.css" />
```

If you use CSS imports from JavaScript:

```js
import '@nl-design-system-candidate/note-css/dist/note.css';
```

If you use SCSS:

```scss
@use '@nl-design-system-candidate/note-css/forward.scss';
```

## CSS classes

| name                 | description                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| `.nl-note`           | The main class. Use it on a `<div>` element.                                                           |
| `.nl-note--info`     | Modifier for an informative remark. Use it together with `.nl-note`.                                   |
| `.nl-note--error`    | Modifier for an error or something that is not possible. Use it together with `.nl-note`.              |
| `.nl-note--success`  | Modifier for a positive remark. Use it together with `.nl-note`.                                       |
| `.nl-note--warning`  | Modifier for a warning. Use it together with `.nl-note`.                                               |
| `.nl-note--accent-1` | Modifier for the accent color 1, without a fixed meaning. Use it together with `.nl-note`.             |
| `.nl-note--accent-2` | Modifier for the accent color 2, without a fixed meaning. Use it together with `.nl-note`.             |
| `.nl-note--accent-3` | Modifier for the accent color 3, without a fixed meaning. Use it together with `.nl-note`.             |
| `.nl-note__icon`     | The optional icon container. Use it on a `<div>` element, as the first child of `.nl-note`.            |
| `.nl-note__content`  | The content container. Use it on a `<div>` element, as a child of `.nl-note`.                          |
| `.nl-note__message`  | The message container. Use it on a `<div>` element, as the first child of `.nl-note__content`.         |
| `.nl-note__header`   | The optional header container. Use it on a `<div>` element, as the first child of `.nl-note__message`. |
| `.nl-note__heading`  | The heading. Use it on a `<h1>` to `<h6>` element, inside `.nl-note__header`.                          |
| `.nl-note__body`     | The body container with the text of the Note. Use it on a `<div>` element, inside `.nl-note__message`. |

Always use exactly one purpose modifier. Use `.nl-note--info` by default. Without a modifier, the Note has no purpose colors.

## SCSS mixins

| name                           | description                               |
| ------------------------------ | ----------------------------------------- |
| `nl-note`                      | Styles for the Note                       |
| `nl-note--forced-colors`       | Styles for the Note in forced colors mode |
| `nl-note--info`                | Styles for the `info` purpose             |
| `nl-note--error`               | Styles for the `error` purpose            |
| `nl-note--success`             | Styles for the `success` purpose          |
| `nl-note--warning`             | Styles for the `warning` purpose          |
| `nl-note--accent-1`            | Styles for the `accent-1` purpose         |
| `nl-note--accent-2`            | Styles for the `accent-2` purpose         |
| `nl-note--accent-3`            | Styles for the `accent-3` purpose         |
| `nl-note__icon`                | Styles for the icon                       |
| `nl-note__icon--forced-colors` | Styles for the icon in forced colors mode |
| `nl-note__content`             | Styles for the content                    |
| `nl-note__message`             | Styles for the message                    |
| `nl-note__header`              | Styles for the header                     |
| `nl-note__heading`             | Styles for the heading                    |
| `nl-note__body`                | Styles for the body                       |

## Usage

Put `role="note"` on `.nl-note`. The Note is not a live region: use it for content that is
part of the page, not for messages that appear after an action of the user.

```html
<div class="nl-note nl-note--info" role="note">
  <div class="nl-note__content">
    <div class="nl-note__message">
      <div class="nl-note__header">
        <h2 class="nl-heading nl-heading--level-2 nl-note__heading">Opening hours</h2>
      </div>
      <div class="nl-note__body">
        <p>The city office is closed on Mondays.</p>
      </div>
    </div>
  </div>
</div>
```

The header is optional. A heading may also be placed in the body, for example when the content comes from a rich
text editor.

### With an icon

Use `nl-note__icon` for an optional icon before the content. Hide a decorative icon from assistive technology:
the text of the Note must convey the purpose, not the icon or the color alone.

```html
<div class="nl-note nl-note--warning" role="note">
  <div class="nl-note__icon">
    <span class="example-icon" aria-hidden="true">
      <!-- icon -->
    </span>
  </div>
  <div class="nl-note__content">
    <div class="nl-note__message">
      <div class="nl-note__header">
        <h2 class="nl-heading nl-heading--level-2 nl-note__heading">Apply for your passport in good time</h2>
      </div>
      <div class="nl-note__body">
        <p>In summer it takes longer before your passport is ready.</p>
      </div>
    </div>
  </div>
</div>
```

### SCSS usage

Import the mixins via `forward` (Sass internally uses `_forward.scss`) and use them in your own SCSS:

```scss
@use '@nl-design-system-candidate/note-css/forward.scss' as note;

.example-note {
  @include note.nl-note;
}

.example-note--error {
  @include note.nl-note--error;
}

.example-note__content {
  @include note.nl-note__content;
}

.example-note__message {
  @include note.nl-note__message;
}

.example-note__body {
  @include note.nl-note__body;
}

@media screen and (forced-colors: active) {
  .example-note {
    @include note.nl-note--forced-colors;
  }
}
```

Depending on the tools used, it may be necessary to configure Sass with `loadPaths` so that
`@nl-design-system-candidate/note-css` can be found in the `node_modules` folder.
See [Configuring Sass with `loadPaths`](https://github.com/nl-design-system/candidate/tree/main/packages/components-css#configuring-sass-with-loadpaths) for more information.

## Design Tokens

All NL Design System components are white label. Use Note design tokens to ensure it matches your brand styles. For more information about design tokens, see
[https://nldesignsystem.nl/handboek/huisstijl/design-tokens/](https://nldesignsystem.nl/handboek/huisstijl/design-tokens/).

Different visual styles are made with design tokens only, using the same CSS classes. For example, a Note with a
colored column for the icon uses the `icon.padding-*` and `{purpose}.icon.background-color` tokens.

See [nldesignsystem.nl/note/#design-tokens](https://nldesignsystem.nl/note/#design-tokens) for a full overview of the Note tokens. These tokens can be found in the tokens package [`@nl-design-system-candidate/note-tokens`](https://www.npmjs.com/package/@nl-design-system-candidate/note-tokens).

## Other implementations

Want to use Note with React? Follow the instructions described in the React package
[`@nl-design-system-candidate/note-react`](https://www.npmjs.com/package/@nl-design-system-candidate/note-react).

Want to use Note with other frameworks or vanilla JavaScript? The React component is based on the CSS package
[`@nl-design-system-candidate/note-css`](https://www.npmjs.com/package/@nl-design-system-candidate/note-css).

## Figma, Storybook and more

Read more about the Note in Dutch and find links to other resources like Figma and Storybook on [https://nldesignsystem.nl/note](https://nldesignsystem.nl/note).
