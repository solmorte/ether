import { css } from 'lit';

export const styles = css`
    :host {
        display: var(--eu-btn-host-display, flex);
        width: var(--_width);
        height: var(--_height);

        --_bg-base: var(--eu-btn-bg, var(--eu-primary));
        --_bg-hover: var(--eu-btn-hover-bg, color-mix(in oklch, var(--_bg-base) 85%, var(--_color)));
        --_color: var(--eu-btn-color, var(--eu-text));
        --_gap: var(--eu-btn-gap, var(--eu-space-2));
        --_border: var(--eu-btn-border, var(--_border-thickness) var(--_border-style) var(--_border-color));
        --_border-color: var(--eu-btn-border-color, var(--_bg-base));
        --_border-thickness: var(--eu-btn-border-thickness, 1px);
        --_border-style: var(--eu-btn-border-style, solid);
        --_radius: var(--eu-btn-radius, var(--eu-radius-sm));
        --_padding: var(--eu-btn-padding, 0 var(--eu-space-4));
        --_width: var(--eu-btn-width, fit-content);
        --_height: var(--eu-btn-height, var(--eu-size-md));
        --_transition-length: var(--eu-btn-transition-length, var(--eu-transition));
    }

    button {
        display: var(--eu-btn-display, flex);
        width: var(--eu-btn-inner-width, 100%);
        height: var(--eu-btn-inner-height, 100%);
        min-width: var(--eu-btn-min-width, 0);
        align-items: var(--eu-btn-align-items, center);
        justify-content: var(--eu-btn-justify-content, center);
        gap: var(--_gap);
        cursor: var(--eu-btn-cursor, pointer);
        border: var(--_border);
        border-radius: var(--_radius);
        padding: var(--_padding);
        background-color: var(--_bg-base);
        color: var(--_color);
        transition: var(--eu-btn-transition, background-color var(--_transition-length) ease);
    }

    button:hover {
        background-color: var(--_bg-hover);
    }

    /* ALIGN attr */
    :host([align="start"]) button {justify-content: var(--eu-btn-align-start, flex-start);}
    :host([align="end"]) button {justify-content: var(--eu-btn-align-end, flex-end);}
    :host([align="between"]) button {justify-content: var(--eu-btn-align-between, space-between);}

    /* TYPE attr */
    :host(:not([type])), :host([type="primary"]) {
        --_border-thickness: var(--eu-btn-primary-border-thickness, 0);
        --_bg-base: var(--eu-btn-primary-bg, var(--eu-primary));
        --_color: var(--eu-btn-primary-color, var(--eu-bg));

        &:host([danger]) {
            --_bg-base: var(--eu-btn-primary-danger-bg, var(--eu-danger));
        }
    }
    
    :host([type="secondary"]) {
        --_bg-base: var(--eu-btn-secondary-bg, color-mix(in oklch, var(--eu-btn-bg, var(--eu-secondary)) 40%, transparent));
        --_border-color: var(--eu-btn-secondary-border-color, var(--eu-secondary));

        &:host([danger]) {
            --_color: var(--eu-btn-secondary-danger-color, var(--eu-danger));
            --_bg-base: var(--eu-btn-secondary-danger-bg, color-mix(in oklch, var(--eu-danger) 20%, transparent));
            --_border-color: var(--eu-btn-secondary-danger-border-color, var(--eu-danger));
        }
    }

    :host([type="ghost"]) {
        --_bg-base: var(--eu-btn-ghost-bg, transparent);
        --_border-color: var(--eu-btn-ghost-border-color, var(--eu-separation));
        --_border-style: var(--eu-btn-ghost-border-style, dashed);

        &:host([danger]) {
            --_border-color: var(--eu-btn-ghost-danger-border-color, var(--eu-danger));
            --_color: var(--eu-btn-ghost-danger-color, var(--eu-danger));
        }
    }

    :host([type="subtle"]) {
        --_bg-base: var(--eu-btn-subtle-bg, transparent);

        &:host([danger]) {
            --_color: var(--eu-btn-subtle-danger-color, var(--eu-danger));
        }
    }

    :host([type="flush"]) {
        --_bg-base: var(--eu-btn-flush-bg, transparent);
        --_margin: 0;
        --_radius: var(--eu-btn-flush-radius, 0);
        --_width: var(--eu-btn-flush-width, 100%);

        &:host([danger]) {
            --_color: var(--eu-btn-flush-danger-color, var(--eu-danger));
        }
    }

    :host([icon]) {
        aspect-ratio: var(--eu-btn-icon-aspect-ratio, 1/1);
    }
`;