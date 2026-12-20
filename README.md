# **Ether**

A lightweight library of reusable web components and icons for building consistent, interactive UIs.

## Why I made it
I have yet to find a web components library that's easy to use and isn't super bloated, so I decided to make my own (also as an excuse to learn Lit and other web component things).

## What I built for Hack Club Terra

Ether is my Terra project, a lightweight UI library made with Lit. It brings together reusable web components, shared design tokens, and a companion icon font so developers can build a consistent interface without using a large and perhaps bloated UI framework.

The current project includes 14 UI components, the separate `@etherui/icons` package, and a demo and documentation site.

# Demo

- A kitchen sink demo of the project can be found at https://etherui.surge.sh/demo/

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
| `<eu-badge>` | Compact status badge with semantic color variants. | Available |
| `<eu-button>` | Customizable button with variants, alignment, danger, and loading states. | Available |
| `<eu-callout>` | Highlighted message with a type-specific icon and optional custom header. | Available |
| `<eu-card>` | Content container with an optional label or slotted header. | Available |
| `<eu-content-switcher>` | Tabbed panels labeled from their `data-label` attributes. | Available |
| `<eu-divider>` | Horizontal or vertical separator, with optional text and dashed styling. | Available |
| `<eu-icon>` | Icon-font glyph by name; requires the Ether Icons stylesheet. | Available |
| `<eu-input>` | Text, password, email, number, `tel`, or search input. | Available |
| `<eu-loader>` | Loading spinner. | Available |
| `<eu-progress>` | Determinate progress bar or circular indicator. | Available |
| `<eu-segmented-control>` | Mutually exclusive button options with a moving active indicator. | Available |
| `<eu-stepper>` | Increment/decrement control for numeric ranges or comma-separated values. | Available |
| `<eu-toggle>` | Binary on/off switch. | Available |
| `<eu-tooltip>` | Shared plain-text and rich-content tooltip. | Available |

See the [UI package README](packages/ui/README.md) for component examples, attributes, and events. See the [icons package README](packages/icons/README.md) for icon setup and available names.

# Tokens
Global Ether variables for spacing, colors, and timing.

| Token | Default |
|---|---|
| Named colors ||
| `--eu-gray-[25, 50, 100, 200, 300, 600, 700, 800, 900, 950]` | `#f8fafc`, `#f1f5f9`, `#e7edf4`, `#d1dbe6`, `#aab8c7`, `#536274`, `#334155`, `#1c2736`, `#111c2c`, `#0a111c` |
| `--eu-blue-[300, 400, 600, 900]` | `#8dbcf5`, `#5794e8`, `#266fe0`, `#1b3d78` |
| `--eu-green-[400, 700]`, `--eu-red-[400, 700]` | `#59d19b`, `#147a51`; `#ff8c94`, `#bd3642` |
| `--eu-amber-[400, 700]`, `--eu-purple-[400, 700]` | `#ffd36f`, `#805500`; `#c3a6ff`, `#6945b8` |
| `--eu-white`, `--eu-black` | `#ffffff`, `#000000` |
| Semantic colors ||
| `--eu-bg` | `light-dark(var(--eu-gray-25), var(--eu-gray-950))` |
| `--eu-surface` | `light-dark(var(--eu-gray-50), var(--eu-gray-800))` |
| `--eu-text` | `light-dark(var(--eu-gray-900), var(--eu-gray-25))` |
| `--eu-text-muted` | `light-dark(var(--eu-gray-600), var(--eu-gray-300))` |
| `--eu-separation` | `light-dark(var(--eu-gray-200), var(--eu-gray-700))` |
| `--eu-primary` | `light-dark(var(--eu-blue-900), var(--eu-blue-300))` |
| `--eu-secondary` | `light-dark(var(--eu-blue-600), var(--eu-blue-400))` |
| `--eu-accent` | `light-dark(var(--eu-blue-600), var(--eu-blue-300))` |
| `--eu-hover-dir` | `light-dark(var(--eu-black), var(--eu-white))` |
| `--eu-success` | `light-dark(var(--eu-green-700), var(--eu-green-400))` |
| `--eu-danger` | `light-dark(var(--eu-red-700), var(--eu-red-400))` |
| `--eu-warning` | `light-dark(var(--eu-amber-700), var(--eu-amber-400))` |
| `--eu-tip` | `light-dark(var(--eu-purple-700), var(--eu-purple-400))` |
| Scale & Sizing ||
| `--eu-space-[0-8]` | `[0, 0.125, 0.25, 0.5, 0.75, 1, 1.5, 2, 4]rem` |
| `--eu-size-[sm, md, lg]` | `[1.75, 2.25, 2.75]rem` |
| `--eu-radius-[tiny, sm, md, lg, full]` | `[0.125, 0.25, 0.5, 0.75, 9999]rem` |
| `--eu-text-[tiny, sm, md, normal, lg]` | `[0.5, 0.75, 0.9, 1, 1.2]rem` |
| Utility ||
| `--eu-transition` | `0.2s` |
| `--eu-focus-ring` | `var(--eu-accent)` |

Semantic color tokens switch with the active color scheme. Browsers without `light-dark()` use light defaults plus system and explicit `data-theme="dark"` fallbacks.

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
