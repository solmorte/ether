import { css } from 'lit';

export const styles = css`
    :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        pointer-events: none;
        background: var(--eu-tt-bg, var(--eu-surface));
        color: var(--eu-tt-text-color, var(--eu-text));
        padding: var(--eu-space-3) var(--eu-space-4);
        border-radius: var(--eu-radius-sm);
        font-size: var(--eu-text-md);
        line-height: 1.4;
        box-shadow: 0 var(--eu-space-2) 17px color-mix(in oklch, var(--eu-bg) 90%, transparent 10%);
        max-width: 300px;
        opacity: 0;
        visibility: hidden;
        transition: opacity var(--eu-transition) ease, visibility var(--eu-transition) ease;
        display: block;
        border: var(--eu-tt-border, 1px solid var(--eu-separation));
    }

    :host([visible]) {
        opacity: 1;
        visibility: visible;
    }

    :host([visible][interactive]) {
        pointer-events: auto;
    }
`;