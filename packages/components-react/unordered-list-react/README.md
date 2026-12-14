<!-- @license CC0-1.0 -->

# Unordered List React

An unordered list where the sequence of items is not meaningful.

A list where the order of the items is not important.

## Installation

Using npm

```shell
npm install @nl-design-system-candidate/unordered-list-react
```

Using pnpm

```shell
pnpm add @nl-design-system-candidate/unordered-list-react
```

Using yarn

```shell
yarn add @nl-design-system-candidate/unordered-list-react
```

## Usage

With built-in CSS:

```jsx
import { UnorderedList, UnorderedListItem } from '@nl-design-system-candidate/unordered-list-react/css';

<UnorderedList>
  <UnorderedListItem>Passport photo, no older than 6 months</UnorderedListItem>
  <UnorderedListItem>Your old passport</UnorderedListItem>
  <UnorderedListItem>Your appointment confirmation</UnorderedListItem>
</UnorderedList>;
```

Only the React component. You still need to import the CSS separately:

```jsx
import { UnorderedList, UnorderedListItem } from '@nl-design-system-candidate/unordered-list-react';

<UnorderedList>
  <UnorderedListItem>Passport photo, no older than 6 months</UnorderedListItem>
  <UnorderedListItem>Your old passport</UnorderedListItem>
  <UnorderedListItem>Your appointment confirmation</UnorderedListItem>
</UnorderedList>;
```

### With a custom marker

Use the `marker` prop on `UnorderedListItem` to replace the default bullet with an icon or other visual.

```jsx
import { Icon } from '@example/icon-react';
import { IconPointFilled } from '@example/icons';

<UnorderedList>
  <UnorderedListItem
    marker={
      <Icon label="Bullet">
        <IconPointFilled />
      </Icon>
    }
  >
    Passport photo, no older than 6 months
  </UnorderedListItem>
  <UnorderedListItem
    marker={
      <Icon label="Bullet">
        <IconPointFilled />
      </Icon>
    }
  >
    Your old passport
  </UnorderedListItem>
</UnorderedList>;
```

When the icon does not provide an accessible label, provide the accessible label using the
`markerLabel` prop on `UnorderedListItem`.

```jsx
import { Icon } from '@example/icon-react';
import { IconPointFilled } from '@example/icons';

<UnorderedList>
  <UnorderedListItem
    marker={
      <Icon>
        <IconPointFilled />
      </Icon>
    }
    markerLabel="Bullet"
  >
    Passport photo, no older than 6 months
  </UnorderedListItem>
  <UnorderedListItem
    marker={
      <Icon>
        <IconPointFilled />
      </Icon>
    }
    markerLabel="Bullet"
  >
    Your old passport
  </UnorderedListItem>
</UnorderedList>;
```

The marker is automatically hidden from assistive technology with `aria-hidden="true"` when
`markerLabel` is set, and `markerLabel` is rendered as visually hidden accessible text.

Pass only the icon to `marker`. `UnorderedListItem` renders the marker element around it.

### Content of an Unordered List Item

The `UnorderedListItem` accepts plain text and phrasing content as `children`, for example inline elements such
as `<strong>`, `<em>` and links. It can also contain `<p>` elements and a nested `UnorderedList`.

```jsx
<UnorderedList>
  <UnorderedListItem>
    Bring a valid identity document
    <UnorderedList>
      <UnorderedListItem>Passport</UnorderedListItem>
      <UnorderedListItem>Identity card</UnorderedListItem>
    </UnorderedList>
  </UnorderedListItem>
  <UnorderedListItem>Your appointment confirmation</UnorderedListItem>
</UnorderedList>
```

## Props

### `UnorderedList`

| Prop        | Description                                                      | Type                    | Default |
| ----------- | ---------------------------------------------------------------- | ----------------------- | ------- |
| `children`  | List items, typically one or more `UnorderedListItem` components | `ReactNode`             | —       |
| `className` | Additional CSS classes alongside `nl-unordered-list`             | `string`                | —       |
| `ref`       | Ref forwarded to the underlying `<ul>` element                   | `Ref<HTMLUListElement>` | —       |

In addition to the props above, `UnorderedList` accepts all standard HTML attributes of a `<ul>` element
and forwards a `ref` to the underlying `<ul>` element.

### `UnorderedListItem`

| Prop          | Description                                                                                                                                                                                                          | Type                 | Default |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ------- |
| `children`    | Content of the list item                                                                                                                                                                                             | `ReactNode`          | —       |
| `marker`      | Custom marker visual, hidden from assistive technology automatically                                                                                                                                                 | `ReactNode`          | —       |
| `markerLabel` | Accessible label for the custom marker, rendered as visually hidden text. Use it when the marker adds meaning; leave it out for a decorative marker. TypeScript reports an error for `markerLabel` without `marker`. | `ReactNode`          | —       |
| `className`   | Additional CSS classes alongside `nl-unordered-list__item`                                                                                                                                                           | `string`             | —       |
| `ref`         | Ref forwarded to the underlying `<li>` element                                                                                                                                                                       | `Ref<HTMLLIElement>` | —       |

In addition to the props above, `UnorderedListItem` accepts all standard HTML attributes of an `<li>`
element and forwards a `ref` to the underlying `<li>` element.

## Design Tokens

All NL Design System components are white label. Use Unordered List design tokens to ensure it matches your brand styles. For more information about design tokens, see
[https://nldesignsystem.nl/handboek/huisstijl/design-tokens/](https://nldesignsystem.nl/handboek/huisstijl/design-tokens/).

See [nldesignsystem.nl/unordered-list/#design-tokens](https://nldesignsystem.nl/unordered-list/#design-tokens) for a full overview of the Unordered List tokens. These tokens can be found in the tokens package [`@nl-design-system-candidate/unordered-list-tokens`](https://www.npmjs.com/package/@nl-design-system-candidate/unordered-list-tokens).

## Other implementations

Want to use Unordered List without React? Use the CSS and HTML described in the CSS package
[`@nl-design-system-candidate/unordered-list-css`](https://www.npmjs.com/package/@nl-design-system-candidate/unordered-list-css).

## Figma, Storybook and more

Read more about the Unordered List in Dutch and find links to other resources like Figma and Storybook on [https://nldesignsystem.nl/unordered-list](https://nldesignsystem.nl/unordered-list).
