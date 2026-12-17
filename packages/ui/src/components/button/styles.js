import { css } from 'lit';

export const styles = css`
    :host {
        display: flex;
        width: var(--_width);
        height: var(--eu-size-md);
        margin: var(--eu-btn-margin, 0);

        --_background: var(--eu-btn-bg, var(--eu-primary));
        --_color: var(--eu-btn-color, var(--eu-text));
        --_border-color: var(--_background);
        --_border-style: solid;
        --_border-width: 1px;
        --_radius: var(--eu-radius-sm);
        --_width: fit-content;
    }

    button {
        display: flex;
        width: 100%;
        height: 100%;
        min-width: 0;
        align-items: center;
        justify-content: center;
        gap: var(--eu-btn-gap, var(--eu-space-2));
        cursor: pointer;
        border: var(--_border-width) var(--_border-style) var(--_border-color);
        border-radius: var(--_radius);
        padding: var(--eu-btn-padding, 0 var(--eu-space-4));
        background-color: var(--_background);
        color: var(--_color);
        font-size: var(--eu-btn-font-size, inherit);
        transition: background-color var(--eu-transition) ease;
    }

    button:hover {
        background-color: color-mix(in oklch, var(--_background) 85%, var(--_color));
    }

    :host([align="start"]) button {justify-content: flex-start;}
    :host([align="end"]) button {justify-content: flex-end;}
    :host([align="between"]) button {justify-content: space-between;}

    :host(:not([type])), :host([type="primary"]) {
        --_background: var(--eu-btn-bg, var(--eu-primary));
        --_color: var(--eu-btn-color, var(--eu-bg));
        --_border-width: 0;

        &:host([danger]) {
            --_background: var(--eu-btn-bg, var(--eu-danger));
        }
    }

    :host([type="secondary"]) {
        --_background: var(--eu-btn-bg, color-mix(in oklch, var(--eu-secondary) 40%, transparent));
        --_color: var(--eu-btn-color, var(--eu-text));
        --_border-color: var(--eu-secondary);

        &:host([danger]) {
            --_background: var(--eu-btn-bg, color-mix(in oklch, var(--eu-danger) 20%, transparent));
            --_color: var(--eu-btn-color, var(--eu-danger));
            --_border-color: var(--eu-danger);
        }
    }

    :host([type="ghost"]) {
        --_background: var(--eu-btn-bg, transparent);
        --_border-color: var(--eu-separation);
        --_border-style: dashed;

        &:host([danger]) {
            --_color: var(--eu-btn-color, var(--eu-danger));
            --_border-color: var(--eu-danger);
        }
    }

    :host([type="subtle"]) {
        --_background: var(--eu-btn-bg, transparent);

        &:host([danger]) {
            --_color: var(--eu-btn-color, var(--eu-danger));
        }
    }

    :host([type="flush"]) {
        --_background: var(--eu-btn-bg, transparent);
        --_width: 100%;
        --_radius: 0;

        &:host([danger]) {
            --_color: var(--eu-btn-color, var(--eu-danger));
        }
    }

    :host([icon]) {
        aspect-ratio: 1;
    }
`;
