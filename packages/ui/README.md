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

### `<eu-badge>`

```html
<eu-badge color="success">Saved</eu-badge>
<eu-badge color="warning">Needs review</eu-badge>
```

`color` accepts `success`, `warning`, `danger`, or `tip` (the default). Override the badge color with `--eu-badge-color`.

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

The button exposes a small set of custom properties for common styling and a `control` part for other adjustments:

```css
eu-button {
  --eu-btn-bg: rebeccapurple;
  --eu-btn-color: white;
  --eu-btn-padding: 0.75rem 1.25rem;
}

eu-button::part(control) {
  text-transform: uppercase;
}
```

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

### `<eu-progress>`

```html
<eu-progress label="Uploading" value="53" goal="100"></eu-progress>
<eu-progress label="Preparing files" type="circle" value="3" goal="5" unit="files"></eu-progress>
```

`value` is the current progress and defaults to `0`; `goal` is the maximum and defaults to `100`. Values are clamped between `0` and `goal`. `type` accepts `bar` (default) or `circle`. The `unit` attribute is shown after the value and defaults to `%`; set it to `nodisplay` to hide the value text below the indicator. Use the `label` attribute to name the progress indicator accessibly. The named `label` slot can provide richer visible label content.

This component displays determinate progress. Use `<eu-loader>` for an indeterminate loading state.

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

### `<eu-tooltip>`

Place one tooltip element near the end of `<body>`. Tooltip-enabled components show plain text from `tooltip` or rich content from a template referenced by `tooltip-template`:

```html
<eu-button tooltip="Saved successfully">Save</eu-button>
<eu-button tooltip-template="help-tooltip">Help</eu-button>

<template id="help-tooltip">
  <strong>Need help?</strong>
  <p>Contact support for assistance.</p>
</template>

<eu-tooltip></eu-tooltip>
```

Tooltips open on hover or focus. Rich templates are interactive by default. Tooltip attributes are supported by `<eu-badge>`, `<eu-button>`, `<eu-icon>`, `<eu-input>`, `<eu-progress>`, `<eu-segmented-control>`, `<eu-stepper>`, and `<eu-toggle>`. Regular HTML elements can use `data-tooltip` or `data-tooltip-template` instead.

## Styling

Load `@etherui/ui/styles.css` to use the component styles and default design tokens. Each component exposes a small set of custom properties for common choices such as colors, padding, and text size. For one-off styling, use its `::part` hooks rather than requiring a new custom property for every CSS declaration. The supported properties and parts are listed in each component's CSS documentation in `packages/ui/src/components/`.

For example, use a custom property for a common theme choice and a part for a one-off header adjustment:

```css
eu-card {
  --eu-card-bg: var(--eu-surface);
  --eu-card-padding: var(--eu-space-5);
}

eu-card::part(header) {
  color: var(--eu-accent);
  border-bottom: 2px solid var(--eu-accent);
}
```

Available parts:

| Component | Parts |
| --- | --- |
| `eu-button` | `control` |
| `eu-callout` | `wrapper`, `header`, `content` |
| `eu-card` | `container`, `header`, `content` |
| `eu-content-switcher` | `container`, `tablist`, `tab`, `tab-control`, `content` |
| `eu-divider` | `wrapper`, `base` (legacy), `line`, `label` |
| `eu-icon` | `icon` |
| `eu-input` | `wrapper`, `control`, `error` |
| `eu-loader` | `spinner`, `path` |
| `eu-progress` | `label`, `indicator`, `fill`, `value`, `textdisplay` |
| `eu-segmented-control` | `track`, `indicator` |
| `eu-stepper` | `decrement`, `decrement-control`, `input`, `input-control`, `increment`, `increment-control` |
| `eu-toggle` | `control` |

Shared defaults from the component base styles can also be overridden:

- `--eu-box-sizing` controls component and internal element box sizing (`border-box` by default).
- `--eu-host-color` controls the default host text color (`var(--eu-text, inherit)`).
- `--eu-font-smoothing` controls host font smoothing (`antialiased`).
- `--eu-hidden-display` controls the display value for hidden components (`none`).
- `--eu-disabled-opacity`, `--eu-disabled-pointer-events`, and `--eu-disabled-cursor` control the disabled appearance and interaction defaults.
- `--eu-focus-outline`, `--eu-focus-outline-offset`, and `--eu-focus-outline-hidden` control shared focus outlines.
- `--eu-focus-ring` controls the shared focus color and defaults to `--eu-accent`.

Raw design primitives can still be overridden on `:root`, including `--eu-font-family`, `--eu-line-height`, `--eu-size-sm`, `--eu-size-md`, `--eu-size-lg`, `--eu-radius-sm`, `--eu-space-4`, `--eu-accent`, and `--eu-shadow-sm`.

## Development

From the repository root, install dependencies and build the package:

```sh
npm install
npm run build --workspace @etherui/ui
```

The build writes the bundled JavaScript and CSS to `packages/ui/dist/`.
