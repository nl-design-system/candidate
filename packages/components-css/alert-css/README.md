<!-- @license CC0-1.0 -->

# Alert CSS

Important message providing information about the user’s current activity.

## Installation

Using npm

```shell
npm install @nl-design-system-candidate/alert-css
```

Using pnpm

```shell
pnpm add @nl-design-system-candidate/alert-css
```

If you use a CDN, you can import the CSS like this:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@nl-design-system-candidate/alert-css/dist/alert.css" />
```

If you don't use a CDN, you can import the CSS from `node_modules/`:

```html
<link rel="stylesheet" href="node_modules/@nl-design-system-candidate/alert-css/dist/alert.css" />
```

If you use CSS imports from JavaScript:

```js
import '@nl-design-system-candidate/alert-css/dist/alert.css';
```

If you use SCSS:

```scss
@use '@nl-design-system-candidate/alert-css/forward.scss';
```

## CSS classes

| name                 | description                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| `.nl-alert`          | The main class. Use it on a `<div>` element.                                                            |
| `.nl-alert--info`    | Modifier for an informative message. Use it together with `.nl-alert`.                                  |
| `.nl-alert--error`   | Modifier for an error message. Use it together with `.nl-alert`.                                        |
| `.nl-alert--success` | Modifier for a success message. Use it together with `.nl-alert`.                                       |
| `.nl-alert--warning` | Modifier for a warning. Use it together with `.nl-alert`.                                               |
| `.nl-alert__icon`    | The optional icon container. Use it on a `<div>` element, as the first child of `.nl-alert`.            |
| `.nl-alert__content` | The content container. Use it on a `<div>` element, as a child of `.nl-alert`.                          |
| `.nl-alert__message` | The message container. Use it on a `<div>` element, as the first child of `.nl-alert__content`.         |
| `.nl-alert__header`  | The optional header container. Use it on a `<div>` element, as the first child of `.nl-alert__message`. |
| `.nl-alert__heading` | The heading. Use it on a `<h1>` to `<h6>` element, inside `.nl-alert__header`.                          |
| `.nl-alert__body`    | The body container with the message text. Use it on a `<div>` element, inside `.nl-alert__message`.     |
| `.nl-alert__footer`  | The optional footer container. Use it on a `<div>` element, as the last child of `.nl-alert__content`.  |

Always use exactly one purpose modifier. Without a modifier, the Alert has no purpose colors.

## SCSS mixins

| name                            | description                                |
| ------------------------------- | ------------------------------------------ |
| `nl-alert`                      | Styles for the Alert                       |
| `nl-alert--forced-colors`       | Styles for the Alert in forced colors mode |
| `nl-alert--info`                | Styles for the `info` purpose              |
| `nl-alert--error`               | Styles for the `error` purpose             |
| `nl-alert--success`             | Styles for the `success` purpose           |
| `nl-alert--warning`             | Styles for the `warning` purpose           |
| `nl-alert__icon`                | Styles for the icon                        |
| `nl-alert__icon--forced-colors` | Styles for the icon in forced colors mode  |
| `nl-alert__content`             | Styles for the content                     |
| `nl-alert__message`             | Styles for the message                     |
| `nl-alert__header`              | Styles for the header                      |
| `nl-alert__heading`             | Styles for the heading                     |
| `nl-alert__body`                | Styles for the body                        |
| `nl-alert__footer`              | Styles for the footer                      |

## Usage

Put the `role` on `.nl-alert__message`, not on `.nl-alert`. Use `role="status"` for `info` and `success`, and
`role="alert"` for `error` and `warning`. For the live region to be announced reliably, it must be in the page
before its content changes.

```html
<div class="nl-alert nl-alert--error">
  <div class="nl-alert__content">
    <div class="nl-alert__message" role="alert">
      <div class="nl-alert__header">
        <h2 class="nl-heading nl-heading--level-2 nl-alert__heading">Something went wrong</h2>
      </div>
      <div class="nl-alert__body">
        <p>The "Name" field is required.</p>
      </div>
    </div>
  </div>
</div>
```

The header is optional. A heading may also be placed in the body, for example when the content comes from a rich
text editor.

### With an icon and a footer

Use `nl-alert__icon` for an optional icon before the content. Hide a decorative icon from assistive technology:
the text of the Alert must convey the purpose, not the icon or the color alone. Use `nl-alert__footer` for
actions, such as a Button or a Link.

```html
<div class="nl-alert nl-alert--warning">
  <div class="nl-alert__icon">
    <span class="example-icon" aria-hidden="true">
      <!-- icon -->
    </span>
  </div>
  <div class="nl-alert__content">
    <div class="nl-alert__message" role="alert">
      <div class="nl-alert__header">
        <h2 class="nl-heading nl-heading--level-2 nl-alert__heading">Warning: your session expires soon</h2>
      </div>
      <div class="nl-alert__body">
        <p>Save your changes to avoid losing them.</p>
      </div>
    </div>
    <div class="nl-alert__footer">
      <a href="#save">Save changes</a>
    </div>
  </div>
</div>
```

### Moving focus to the Alert

To move the keyboard focus to the Alert from code, for example after submitting a form, add `tabindex="-1"` to
`.nl-alert` and leave out the `role`. The Alert is then read out because it receives focus, so it does not need to
be a live region as well.

```html
<div class="nl-alert nl-alert--error" tabindex="-1">
  <div class="nl-alert__content">
    <div class="nl-alert__message">
      <div class="nl-alert__body">
        <p>The form contains 2 errors.</p>
      </div>
    </div>
  </div>
</div>
```

### SCSS usage

Import the mixins via `forward` (Sass internally uses `_forward.scss`) and use them in your own SCSS:

```scss
@use '@nl-design-system-candidate/alert-css/forward.scss' as alert;

.example-alert {
  @include alert.nl-alert;
}

.example-alert--error {
  @include alert.nl-alert--error;
}

.example-alert__content {
  @include alert.nl-alert__content;
}

.example-alert__message {
  @include alert.nl-alert__message;
}

.example-alert__body {
  @include alert.nl-alert__body;
}

@media screen and (forced-colors: active) {
  .example-alert {
    @include alert.nl-alert--forced-colors;
  }
}
```

Depending on the tools used, it may be necessary to configure Sass with `loadPaths` so that
`@nl-design-system-candidate/alert-css` can be found in the `node_modules` folder.
See [Configuring Sass with `loadPaths`](https://github.com/nl-design-system/candidate/tree/main/packages/components-css#configuring-sass-with-loadpaths) for more information.

## Design Tokens

All NL Design System components are white label. Use Alert design tokens to ensure it matches your brand styles. For more information about design tokens, see
[https://nldesignsystem.nl/handboek/huisstijl/design-tokens/](https://nldesignsystem.nl/handboek/huisstijl/design-tokens/).

Different visual styles are made with design tokens only, using the same CSS classes. For example, an Alert with a
colored column for the icon uses the `icon.padding-*` and `{purpose}.icon.background-color` tokens.

See [nldesignsystem.nl/alert/#design-tokens](https://nldesignsystem.nl/alert/#design-tokens) for a full overview of the Alert tokens. These tokens can be found in the tokens package [`@nl-design-system-candidate/alert-tokens`](https://www.npmjs.com/package/@nl-design-system-candidate/alert-tokens).

## Other implementations

Want to use Alert with React? Follow the instructions described in the React package
[`@nl-design-system-candidate/alert-react`](https://www.npmjs.com/package/@nl-design-system-candidate/alert-react).

Want to use Alert with other frameworks or vanilla JavaScript? The React component is based on the CSS package
[`@nl-design-system-candidate/alert-css`](https://www.npmjs.com/package/@nl-design-system-candidate/alert-css).

## Figma, Storybook and more

Read more about the Alert in Dutch and find links to other resources like Figma and Storybook on [https://nldesignsystem.nl/alert](https://nldesignsystem.nl/alert).
