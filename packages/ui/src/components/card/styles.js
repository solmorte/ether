import { css } from 'lit';

export const styles = css`
    :host {
        width: var(--eu-card-host-width, var(--_width));

        --_border: var(--eu-card-border, var(--eu-separation));
        --_padding: var(--eu-card-padding, var(--eu-space-4));
        --_radius: var(--eu-card-radius, var(--eu-radius-sm));
        --_width: var(--eu-card-width, 100%);
    }

    section {
        border: var(--eu-card-container-border, 1px solid var(--_border));
        border-radius: var(--_radius);
        background: var(--eu-card-bg, var(--eu-surface));
        color: var(--eu-card-color, inherit);
        width: var(--eu-card-container-width, 100%);
        overflow: hidden;
        height: 100%;

        header {
            padding: var(--_padding);
            border-bottom: var(--eu-card-header-border-bottom, 1px solid var(--_border));
            color: var(--eu-card-header-color, var(--eu-text-muted));
            background: var(--eu-card-header-bg, transparent);
            text-transform: var(--eu-card-header-text-transform, none);
            font-size: var(--eu-card-header-font-size, var(--eu-text-sm));
            font-weight: var(--eu-card-header-font-weight, 600);
        }

        main {
            padding: var(--_padding);
        }
    }
`;