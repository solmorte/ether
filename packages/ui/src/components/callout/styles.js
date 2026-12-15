import { css } from 'lit';

export const styles = css`
    :host {
        width: var(--eu-callout-host-width, var(--_width));

        --_color: var(--eu-accent);
        --_border: var(--eu-callout-border, var(--_border-thickness) solid var(--_border-color));
        --_border-thickness: var(--eu-callout-border-thickness, 1px);
        --_border-color: var(--eu-callout-border-color, var(--_color));
        --_radius: var(--eu-callout-radius, var(--eu-radius-sm));
        --_padding: var(--eu-callout-padding, var(--eu-space-3));
        --_width: var(--eu-callout-width, 100%);
    }

    .wrapper {
        width: var(--eu-callout-wrapper-width, 100%);
        border: var(--_border);
        border-left: var(--eu-callout-accent-border, var(--eu-space-2) solid var(--_border-color));
        border-radius: var(--_radius);
    }

    header, main {
        padding: var(--_padding);
    }

    header {
        display: var(--eu-callout-header-display, flex);
        align-items: var(--eu-callout-header-align-items, center);
        gap: var(--eu-callout-header-gap, var(--eu-space-2));
        color: var(--eu-callout-header-color, var(--_color));
        background: var(--eu-callout-header-bg, transparent);
        border-bottom: var(--eu-callout-header-border-bottom, none);
    }

    main {
        color: var(--eu-callout-main-color, inherit);
        background: var(--eu-callout-main-bg, transparent);
    }

    :host([type="note"]) {
        --_color: var(--eu-callout-note-color, var(--eu-accent));
    }

    :host([type="tip"]) {
        --_color: var(--eu-callout-tip-color, var(--eu-tip));
    }

    :host([type="success"]) {
        --_color: var(--eu-callout-success-color, var(--eu-success));
    }

    :host([type="warning"]) {
        --_color: var(--eu-callout-warning-color, var(--eu-warning));
    }

    :host([type="danger"]) {
        --_color: var(--eu-callout-danger-color, var(--eu-danger));
    }
`;