import { css } from 'lit';

export const base = css`
    :host {
        box-sizing: var(--eu-box-sizing, border-box);
        color: var(--eu-host-color, var(--eu-text, inherit));
        font-family: var(--eu-font-family, inherit);
        line-height: var(--eu-line-height, inherit);
        -webkit-font-smoothing: var(--eu-font-smoothing, antialiased);
    }

    *, *::before, *::after {
        box-sizing: var(--eu-box-sizing, border-box);
    }

    :host([hidden]) {display: var(--eu-hidden-display, none) !important;}

    :host([disabled]) {
        opacity: var(--eu-disabled-opacity, 0.5);
        pointer-events: var(--eu-disabled-pointer-events, none);
        cursor: var(--eu-disabled-cursor, not-allowed);
    }

    :focus-visible {
        outline: var(--eu-focus-outline, 2px solid var(--eu-focus-ring, var(--eu-accent)));
        outline-offset: var(--eu-focus-outline-offset, 2px);
    }

    :focus:not(:focus-visible) {
        outline: var(--eu-focus-outline-hidden, none);
    }
`;