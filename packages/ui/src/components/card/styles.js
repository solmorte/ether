import { css } from 'lit';

export const styles = css`
    :host {
        margin: var(--eu-card-margin, 0);
        font-size: var(--eu-card-font-size, inherit);
        width: var(--eu-card-host-width, var(--_width));
        border: var(--eu-card-container-border, 1px solid var(--_border));
        border-radius: var(--_radius);
        background: var(--eu-card-bg, var(--eu-surface));
        display: block;

        --_border: var(--eu-separation);
        --_padding: var(--eu-card-padding, var(--eu-space-4));
        --_radius: var(--eu-radius-sm);
        --_width: 100%;
    }

    section {
        color: var(--eu-card-color, inherit);
        width: 100%;
        overflow: hidden;
        height: 100%;

        header {
            padding: var(--_padding);
            border-bottom: 1px solid var(--_border);
            color: var(--eu-text-muted);
            font-size: var(--eu-text-sm);
            font-weight: 600;
        }

        main {
            padding: var(--_padding);
        }
    }
`;