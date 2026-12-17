import { css } from 'lit';

export const styles = css`
    :host {
        width: 100%;
        margin: var(--eu-callout-margin, 0);
        font-size: var(--eu-callout-font-size, inherit);

        --_color: var(--eu-callout-color, var(--eu-accent));
        --_border: var(--_border-thickness) solid var(--_border-color);
        --_border-thickness: 1px;
        --_border-color: var(--_color);
        --_radius: var(--eu-radius-sm);
        --_padding: var(--eu-callout-padding, var(--eu-space-3));
    }

    .wrapper {
        width: 100%;
        border: var(--_border);
        border-left: var(--eu-space-2) solid var(--_border-color);
        border-radius: var(--_radius);
        background: var(--eu-callout-bg, transparent);
    }

    header, main {
        padding: var(--_padding);
    }

    header {
        display: flex;
        align-items: center;
        gap: var(--eu-space-2);
        padding-bottom: 0;
        color: var(--_color);
    }

    main {
        padding-top: var(--eu-space-2);
        color: var(--eu-callout-text-color, inherit);
    }

    :host([type="note"]) {
        --_color: var(--eu-callout-color, var(--eu-accent));
    }

    :host([type="tip"]) {
        --_color: var(--eu-callout-color, var(--eu-tip));
    }

    :host([type="success"]) {
        --_color: var(--eu-callout-color, var(--eu-success));
    }

    :host([type="warning"]) {
        --_color: var(--eu-callout-color, var(--eu-warning));
    }

    :host([type="danger"]) {
        --_color: var(--eu-callout-color, var(--eu-danger));
    }
`;