import { css } from 'lit';

export const styles = css`
    :host {
        border: 1px solid var(--_color);
        font-size: 0.8em;
        display: flex;
        align-items: center;
        gap: 0.6em;
        break-inside: avoid;
        padding: var(--eu-space-1) var(--eu-space-3);
        border-radius: var(--eu-radius-full);
        color: var(--_color);
        background: color-mix(in oklch, var(--_color) 10%, transparent);
        height: 2rem;

        --_color: var(--eu-badge-color, var(--_specified-semantic-color, var(--eu-tip)));
    }

    :host([color="success"]) {
        --_specified-semantic-color: var(--eu-success);
    }

    :host([color="warning"]) {
        --_specified-semantic-color: var(--eu-warning);
    }

    :host([color="danger"]) {
        --_specified-semantic-color: var(--eu-danger);
    }

    :host([color="tip"]) {
        --_specified-semantic-color: var(--eu-tip);
    }
`;
