import { css } from 'lit';

export const styles = css`
    :host {
        display: flex;
        position: relative;
        background: var(--_bg);
        border: var(--_border);
        border-radius: var(--_radius);
        width: fit-content;
        margin: var(--eu-segctrl-margin, 0);
        font-size: var(--eu-segctrl-font-size, inherit);

        --_bg: var(--eu-segctrl-bg, transparent);
        --_bg-hover: color-mix(in oklch, var(--_bg) 85%, var(--_color));
        --_color: var(--eu-segctrl-color, var(--eu-text));
        --_color-active: var(--eu-segctrl-active-color, var(--eu-bg));
        --_border: 1px solid var(--_border-color);
        --_border-color: var(--eu-segctrl-border-color, var(--eu-separation));
        --_radius: var(--eu-radius-sm);
        --_padding-ext: var(--eu-segctrl-padding, var(--eu-space-2));
        --_padding-int: var(--eu-space-2) var(--eu-space-3);
        --_gap: var(--eu-space-1);
    }

    .track {
        display: flex;
        gap: var(--_gap);
        padding: var(--_padding-ext);
        position: relative;
    }

    ::slotted(button) {
        position: relative;
        z-index: 1;
        border: none;
        background-color: transparent;
        border-radius: var(--_radius);
        padding: var(--_padding-int);
        cursor: pointer;
        transition: background-color var(--eu-transition) ease, color var(--eu-transition) ease;
    }

    ::slotted(button[aria-checked="false"]:hover) {
        background-color: var(--_bg-hover);
    }

    ::slotted(button[aria-checked="true"]) {
        color: var(--_color-active);
    }

    .indicator {
        position: absolute;
        z-index: 0;
        top: var(--_padding-ext);
        bottom: var(--_padding-ext);
        left: 0;
        background: var(--eu-segctrl-indicator-color, var(--_color));
        border-radius: var(--_radius);
        pointer-events: none;
        transition: transform var(--eu-transition) ease, width var(--eu-transition) ease;
    }

    :host([type="primary"]) {
        .indicator {
            background: var(--eu-segctrl-indicator-color, var(--eu-primary));
        }
    }
`;