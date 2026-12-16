import { css } from 'lit';

export const styles = css`
    :host {
        display: var(--eu-input-display, block);
        height: var(--_height);

        --_border-thickness: var(--eu-input-border-thickness, 1px);
        --_border-style: var(--eu-input-border-style, solid);
        --_border-color: var(--eu-input-border-color, var(--eu-separation));
        --_border-hover: var(--eu-input-border-hover, var(--eu-separation));
        --_focus: var(--eu-input-focus, var(--eu-accent));
        --_radius: var(--eu-input-radius, var(--eu-radius-sm));
        --_height: var(--eu-input-height, var(--eu-size-md));
        --_text-align: var(--eu-input-align, left);
        --_input-padding: var(--eu-input-padding, 0 var(--eu-space-4));
    }

    :host([subtle]) {
        --_border-color: var(--eu-input-subtle-border-color, transparent);
    }

    .wrapper {
        --_border: var(--eu-input-border, var(--_border-thickness) var(--_border-style) var(--_border-color));

        border: var(--_border);
        border-radius: var(--_radius);
        background: var(--eu-input-bg, transparent);
        transition: var(--eu-input-transition, border-color var(--eu-transition) ease);
        display: var(--eu-input-wrapper-display, flex);
        height: var(--eu-input-wrapper-height, 100%);

        input {
            background: var(--eu-input-field-bg, none);
            border: var(--eu-input-field-border, none);
            outline: var(--eu-input-field-outline, none);
            width: var(--eu-input-field-width, 100%);
            text-align: var(--_text-align);
            padding: var(--_input-padding);
        }

        &:hover {
            --_border-color: var(--_border-hover);
        }

        &:has(input:focus) {
            --_border-color: var(--_focus);
        }

        ::slotted(eu-button) {
            flex: var(--eu-input-slotted-button-flex, 0);
        }
    }

    :host([subtle]) .wrapper {
        background: var(--eu-input-subtle-bg, transparent);
    }
`;
