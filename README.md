# **Ether**

A lightweight library of reusable web components and icons for building consistent, interactive UIs.

## Why I made it
I have yet to find a web components library that's easy to use and isn't super bloated, so I decided to make my own (also as an excuse to learn Lit and other web component things).

## What I built for Hack Club Terra

Ether is my Terra project, a lightweight UI library made with Lit. It brings together reusable web components, shared design tokens, and a companion icon font so developers can build a consistent interface without using a large and perhaps bloated UI framework.

The current project includes 12 UI components, the separate `@etherui/icons` package, and a (work in progress) demo and documentation site. The UI package's 0.3.0 work is still in progress: the date picker is a shell without date selection.

# Demo

- A work-in-progress documentation site built using Ether can be found at https://etherui.surge.sh/docs.
- You can also tinker with a demo at the [codepen](https://codepen.io/editor/wraithc0de/pen/01a21f9b-8319-77be-91b0-5e7f0e0874f3).

![screenshot of package working](image.png)

# Getting started

The latest published version of both `@etherui/ui` and `@etherui/icons` is currently `0.3.0`.

Install the published UI package and its Lit peer dependency:

```sh
npm install @etherui/ui lit
```

Install the icon package if you use `<eu-icon>` or components with icons:

```sh
npm install @etherui/icons
```

With a bundler that supports CSS imports, load the packages like this:

```js
import '@etherui/ui';
import '@etherui/ui/styles.css';
import '@etherui/icons'; // Optional; required for icon glyphs.
```

You can also use the deployed CDN build:


```html
<link rel="stylesheet" href="https://etherui.surge.sh/cdn/ui/ether.min.css">
<script type="module" src="https://etherui.surge.sh/cdn/ui/ether.min.js"></script>
<link rel="stylesheet" href="https://etherui.surge.sh/cdn/icons/ether-icons.min.css">
```

# Components

| Element | Description | Status |
|---|---|---|
| `<eu-button>` | Customizable button with variants, alignment, danger, and loading states. | Available |
| `<eu-callout>` | Highlighted message with a type-specific icon and optional custom header. | Available |
| `<eu-card>` | Content container with an optional label or slotted header. | Available |
| `<eu-content-switcher>` | Tabbed panels labeled from their `data-label` attributes. | Available |
| `<eu-date-picker>` | Date-picker trigger and popup shell. | Work in progress; date selection is not implemented. |
| `<eu-divider>` | Horizontal or vertical separator, with optional text and dashed styling. | Available |
| `<eu-icon>` | Icon-font glyph by name; requires the Ether Icons stylesheet. | Available |
| `<eu-input>` | Text, password, email, number, `tel`, or search input. | Available |
| `<eu-loader>` | Loading spinner. | Available |
| `<eu-segmented-control>` | Mutually exclusive button options with a moving active indicator. | Available |
| `<eu-stepper>` | Increment/decrement control for numeric ranges or comma-separated values. | Available |
| `<eu-toggle>` | Binary on/off switch. | Available |

See the [UI package README](packages/ui/README.md) for component examples, attributes, and events. See the [icons package README](packages/icons/README.md) for icon setup and available names.

# Tokens
Global Ether variables for spacing, colors, and timing.

| Token | Default |
|---|---|
| Colors ||
| `--eu-bg` | `light-dark(#f0f6fa, #050b0f)` |
| `--eu-surface` | `color-mix(in oklch, var(--eu-bg) 80%, var(--eu-text))` |
| `--eu-text` | `light-dark(#080d12, #edf2f7)` |
| `--eu-text-muted` | `color-mix(in oklch, var(--eu-text) 60%, transparent)` |
| `--eu-separation` | `light-dark(#bbbbbb, #333333)` |
| `--eu-primary` | `light-dark(#16486f, #90c3e9)` |
| `--eu-secondary` | `light-dark(#74bbf1, #0e558b)` |
| `--eu-accent` | `light-dark(#0588e6, #199cfa)` |
| `--eu-hover-dir` | `light-dark(#000000, #ffffff)` |
| `--eu-success` | `light-dark(#4ec157, #327631)` |
| `--eu-danger` | `light-dark(#ec5e5e, #bf3b3b)` |
| `--eu-warning` | `light-dark(#d5ac44, #956e09)` |
| `--eu-tip` | `light-dark(#c879ef, #8c1eae)` |
| Scale & Sizing ||
| `--eu-space-[0-8]` | `[0, 0.125, 0.25, 0.5, 0.75, 1, 1.5, 2, 4]rem` |
| `--eu-size-[sm, md, lg]` | `[1.75, 2.25, 2.75]rem` |
| `--eu-radius-[tiny, sm, md, lg, full]` | `[0.125, 0.25, 0.5, 0.75, 9999]rem` |
| `--eu-text-[tiny, sm, md, normal, lg]` | `[0.5, 0.75, 0.9, 1, 1.2]rem` |
| Utility ||
| `--eu-transition` | `0.2s` |
| `--eu-focus-ring` | `#ff0000` |

# Development

## Building

Run these commands from the repository root. Install dependencies once, then
build either package as needed:

```sh
npm install
```

### Icon Package

```sh
npm run build --workspace @etherui/icons
```

The generated files are written to `packages/icons/dist/`:

```
packages/icons/dist/
├── css/
│   └── ether-icons.css
├── fonts/
│   ├── ether-icons.woff
│   └── ether-icons.woff2
├── preview/
│   └── index.html
└── ether-icons.json 
```

### UI Package

```sh
npm run build --workspace @etherui/ui
```

The generated files are written to `packages/ui/dist/`:

```
packages/ui/dist/
├── styles/
│   ├── index.css
│   └── index.css.map
├── index.js
└── index.js.map
```
