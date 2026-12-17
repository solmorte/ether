import { css } from 'lit';

export const styles = css`
    :host {
        display: block;
        height: var(--_height);
        margin: var(--eu-input-margin, 0);
        color: var(--eu-input-color, inherit);
        font-size: var(--eu-input-font-size, inherit);

        --_border-thickness: 1px;
        --_border-style: solid;
        --_border-color: var(--eu-input-border-color, var(--eu-separation));
        --_border-hover: var(--eu-separation);
        --_focus: var(--eu-accent);
        --_radius: var(--eu-radius-sm);
        --_height: var(--eu-input-height, var(--eu-size-md));
        --_text-align: left;
        --_input-padding: var(--eu-input-padding, 0 var(--eu-space-4));
    }

    :host([subtle]) {
        --_border-color: transparent;
    }

    .wrapper {
        --_border: var(--_border-thickness) var(--_border-style) var(--_border-color);

        border: var(--_border);
        border-radius: var(--_radius);
        background: var(--eu-input-bg, transparent);
        transition: border-color var(--eu-transition) ease;
        display: flex;
        height: 100%;

        input {
            background: none;
            border: none;
            outline: none;
            width: 100%;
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
            flex: 0;
        }
    }

    :host([subtle]) .wrapper {
        background: transparent;
    }
`;
