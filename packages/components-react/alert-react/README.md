<!-- @license CC0-1.0 -->

# Alert React

Important message providing information about the user’s current activity.

## Installation

Using npm

```shell
npm install @nl-design-system-candidate/alert-react
```

Using pnpm

```shell
pnpm add @nl-design-system-candidate/alert-react
```

Using yarn

```shell
yarn add @nl-design-system-candidate/alert-react
```

## Usage

With built-in CSS:

```jsx
import { Alert } from '@nl-design-system-candidate/alert-react/css';

<Alert purpose="error">The "Name" field is required.</Alert>;
```

Only the React component. You still need to import the CSS separately:

```jsx
import { Alert } from '@nl-design-system-candidate/alert-react';

<Alert purpose="error">The "Name" field is required.</Alert>;
```

### Purpose and live region

`purpose` is required. It sets the colors of the Alert and the `role` of the message element:

| `purpose` | `role`   |
| --------- | -------- |
| `info`    | `status` |
| `success` | `status` |
| `error`   | `alert`  |
| `warning` | `alert`  |

Use `contentRole` to choose a different `role`. The `role` is placed on the message element, not on the root
element. For the live region to be announced reliably, render the Alert before its content changes.

```jsx
<Alert purpose="warning" contentRole="status">
  Your session expires in 5 minutes.
</Alert>
```

The purpose must also be clear from the text of the Alert, not only from its color or icon.

### With a heading

Use `heading` together with `headingLevel`. One is not allowed without the other. `headingLevel` is a number, so it
can be calculated from the surrounding content. Values outside 1 to 6 are clamped to the nearest valid level.

```jsx
<Alert purpose="error" heading="Something went wrong" headingLevel={2}>
  The "Name" field is required.
</Alert>
```

The header is optional. A heading may also be placed in `children`, for example when the content comes from a rich
text editor. Use `header` for other content above the body; it is rendered after the `heading`.

### With an icon and a footer

Use `icon` for an optional icon before the content, and `footer` for actions such as a Button or a Link.
Hide a decorative icon from assistive technology.

```jsx
import { Icon } from '@example/icon-react';
import { IconAlertTriangle } from '@example/icons';

<Alert
  purpose="warning"
  heading="Your session expires soon"
  headingLevel={2}
  icon={
    <Icon>
      <IconAlertTriangle />
    </Icon>
  }
  footer={<a href="#save">Save changes</a>}
>
  Save your changes to avoid losing them.
</Alert>;
```

### Moving focus to the Alert

To move the keyboard focus to the Alert from code, for example after submitting a form, pass `tabIndex={-1}` and a
`ref`. The Alert then gets no `role`: it is read out because it receives focus, so it does not need to be a live
region as well.

```jsx
const alertRef = useRef(null);

useEffect(() => {
  alertRef.current?.focus();
}, []);

<Alert purpose="error" tabIndex={-1} ref={alertRef}>
  The form contains 2 errors.
</Alert>;
```

## Props

| Prop           | Description                                                                                                        | Type                                          | Default              |
| -------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- | -------------------- |
| `purpose`      | The purpose of the Alert. Sets the colors and the default `role`. Required.                                        | `'info' \| 'error' \| 'success' \| 'warning'` | —                    |
| `contentRole`  | Overrides the `role` of the purpose. Applied to the message element, not the root. Ignored when `tabIndex` is set. | `'status' \| 'alert' \| string`               | Depends on `purpose` |
| `heading`      | Content of the heading, rendered as a Heading component. Requires `headingLevel`.                                  | `ReactNode`                                   | —                    |
| `headingLevel` | Level of the heading, from `1` to `6`. Requires `heading`.                                                         | `number`                                      | —                    |
| `header`       | Content of the header, after the `heading`.                                                                        | `ReactNode`                                   | —                    |
| `children`     | Content of the body: the message of the Alert.                                                                     | `ReactNode`                                   | —                    |
| `footer`       | Content of the footer, for example a Button or Link.                                                               | `ReactNode`                                   | —                    |
| `icon`         | Content of the optional icon element, shown before the content.                                                    | `ReactNode`                                   | —                    |

In addition to the props above, `Alert` accepts all standard HTML attributes of a `<div>` element, applied to the
root element, and forwards a `ref` to the underlying root `<div>` element.

The package also exports `PURPOSES` and `ROLES`, the lists of allowed values, and `isAlertPurpose()` to check a value
at runtime.

## Design Tokens

All NL Design System components are white label. Use Alert design tokens to ensure it matches your brand styles. For more information about design tokens, see
[https://nldesignsystem.nl/handboek/huisstijl/design-tokens/](https://nldesignsystem.nl/handboek/huisstijl/design-tokens/).

See [nldesignsystem.nl/alert/#design-tokens](https://nldesignsystem.nl/alert/#design-tokens) for a full overview of the Alert tokens. These tokens can be found in the tokens package [`@nl-design-system-candidate/alert-tokens`](https://www.npmjs.com/package/@nl-design-system-candidate/alert-tokens).

## Other implementations

Want to use Alert without React? Use the CSS and HTML described in the CSS package
[`@nl-design-system-candidate/alert-css`](https://www.npmjs.com/package/@nl-design-system-candidate/alert-css).

## Figma, Storybook and more

Read more about the Alert in Dutch and find links to other resources like Figma and Storybook on [https://nldesignsystem.nl/alert](https://nldesignsystem.nl/alert).
