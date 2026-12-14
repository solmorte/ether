import { css } from 'lit';

export const styles = css`
    :host {
        display: block;
        height: var(--_height);

        --_border-thickness: var(--eu-input-border-thickness, 1px);
        --_border-style: var(--eu-input-border-style, solid);
        --_border-color: var(--eu-input-border-color, var(--eu-separation));
        --_border-hover: var(--eu-input-border-hover, var(--eu-separation));
        --_focus: var(--eu-input-focus, var(--eu-accent));
        --_radius: var(--eu-input-radius, var(--eu-radius-sm));
        --_height: var(--eu-input-height, 1.5em);
        --_text-align: var(--eu-input-align, left);
    }

    :host([subtle]) {
        --_border-color: transparent;
    }

    .wrapper {
        --_border: var(--eu-input-border, var(--_border-thickness) var(--_border-style) var(--_border-color));

        border: var(--_border);
        border-radius: var(--_radius);
        transition: border-color 0.15s ease;
        display: flex;
        height: 100%;

        input {
            background: none;
            border: none;
            outline: none;
            width: 100%;
            text-align: var(--_text-align);
        }

        &:hover {
            --_border-color: var(--_border-hover);
        }

        &:has(input:focus) {
            --_border-color: var(--_focus);
        }

        ::slotted(eu-button) {
            flex: 0;
        }
    }

    :host([subtle]) .wrapper {
        background: transparent;
    }
`;
