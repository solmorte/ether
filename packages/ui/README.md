# @etherui/ui

Ether UI is a set of lightweight, Lit-based web components. The package registers its custom elements when imported.

## Install

```sh
npm install @etherui/ui lit
```

If you use `<eu-icon>` or an icon-bearing component, install the icon font package too:

```sh
npm install @etherui/icons
```

## Load

With a bundler that supports CSS imports:

```js
import '@etherui/ui';
import '@etherui/ui/styles.css';
import '@etherui/icons';
```

The UI styles provide component styles and design tokens. The icons stylesheet provides the icon font; it is separate from the UI styles.

## CDN

```html
<link rel="stylesheet" href="https://etherui.surge.sh/cdn/ui/ether.min.css">
<link rel="stylesheet" href="https://etherui.surge.sh/cdn/icons/ether-icons.min.css">
<script type="module" src="https://etherui.surge.sh/cdn/ui/ether.min.js"></script>
```

## Components

This section documents the current 0.3.0 development status. The date picker is still a work in progress; see its section before using it.

### `<eu-button>`

```html
<eu-button type="primary">Save</eu-button>
<eu-button type="secondary" loading>Saving</eu-button>
```

Attributes:

- `type`: `primary` (default), `secondary`, `ghost`, `subtle`, or `flush`.
- `align`: `start`, `center` (default), `end`, or `between`.
- `danger`: applies the danger appearance when present.
- `loading`: displays a loader when present.

Button contents use the default slot and may include rich content, not just plain text.

### `<eu-callout>`

```html
<eu-callout type="warning" title="Caution">
  Check this before continuing.
</eu-callout>
```

`type` accepts `success`, `warning`, `danger`, `note`, or `tip`. The optional `title` attribute sets the header text; otherwise, the type name is used. The default slot is the callout body. Use the `icon` slot to provide a custom header icon:

```html
<eu-callout type="success">
  <eu-icon slot="icon">check</eu-icon>
  Changes saved.
</eu-callout>
```

### `<eu-card>`

```html
<eu-card label="Profile">
  <p>Card content.</p>
</eu-card>
```

Use the optional `label` attribute for a simple header, or provide custom header content in the `header` slot. The default slot contains the card body:

```html
<eu-card>
  <h2 slot="header">Profile</h2>
  <p>Card content.</p>
</eu-card>
```

### `<eu-content-switcher>`

```html
<eu-content-switcher label="Plans">
  <section slot="pages" data-label="Monthly">Monthly plan details.</section>
  <section slot="pages" data-label="Annual">Annual plan details.</section>
</eu-content-switcher>
```

Each panel goes in the `pages` slot. Its `data-label` supplies the tab label; panels without one are labeled `Option 1`, `Option 2`, and so on. `active-index` selects the initial panel and defaults to `0`; `label` sets the accessible name and defaults to `Content switcher`. Selecting a tab emits a bubbling `eu-change` event with `{ index }` in `event.detail`. Arrow-key navigation between tabs is not implemented yet.

### `<eu-date-picker>`

**Work in progress:** this component currently renders a trigger and popup shell, but date selection and calendar behavior are not implemented. The month and year controls currently show placeholder values. Treat the component as experimental and do not rely on it as a functional date picker yet.

### `<eu-divider>`

```html
<eu-divider>Section</eu-divider>
<eu-divider orientation="vertical"></eu-divider>
```

`orientation` is `horizontal` (default) or `vertical`. Add `dashed` for a dashed line. Optional default-slot text labels the divider.

### `<eu-icon>`

```html
<eu-icon>check</eu-icon>
```

The default slot is the icon name. The `@etherui/icons` stylesheet must be loaded for glyphs to display. See the [icon package README](../icons/README.md) for available names.

### `<eu-input>`

```html
<eu-input type="email" placeholder="name@example.com"></eu-input>
<eu-input type="number" value="4" step="2" subtle></eu-input>
```

`type` accepts `text` (default), `password`, `email`, `number`, `tel`, or `search`. `value` can be read or set as a property or attribute. `placeholder` sets the placeholder text, `step` sets the increment for number inputs, and `subtle` removes the default input styling.

### `<eu-loader>`

Displays a loading spinner. It has no public attributes or slots.

### `<eu-segmented-control>`

```html
<eu-segmented-control default="system">
  <button value="light">Light</button>
  <button value="system">System</button>
  <button value="dark">Dark</button>
</eu-segmented-control>
```

Options are slotted `<button>` elements. `default` selects an option by its `value` or zero-based index. `value` can be read or set programmatically. The control emits a bubbling `eu-change` event with `{ value, index, button }` in `event.detail`. `type` accepts `monochrome` (default) or `primary`.

### `<eu-stepper>`

```html
<eu-stepper set="1:10" value="3" step="2"></eu-stepper>
<eu-stepper set="small,medium,large" value="medium" wrap></eu-stepper>
```

`set` defines either an inclusive numeric range (`min:max`) or a comma-separated list; it defaults to an unbounded numeric range. `value` defaults to `0` and is normalized to the range or list. `step` sets the numeric increment and defaults to `1`. Add `wrap` to cycle through a list or finite range at its ends. Changes emit a bubbling `eu-change` event.

### `<eu-toggle>`

```html
<eu-toggle checked></eu-toggle>
```

The `checked` attribute reflects the toggle state.

## Styling

Load `@etherui/ui/styles.css` to use the component styles and default design tokens. Customize a component with its documented `--eu-*` CSS custom properties, or override the global tokens on `:root`.

## Development

From the repository root, install dependencies and build the package:

```sh
npm install
npm run build --workspace @etherui/ui
```

The build writes the bundled JavaScript and CSS to `packages/ui/dist/`.
