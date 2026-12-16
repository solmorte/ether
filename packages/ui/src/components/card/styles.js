import { css } from 'lit';

export const styles = css`
    :host {
        width: var(--eu-card-host-width, var(--_width));

        --_border: var(--eu-card-border, var(--eu-separation));
        --_padding: var(--eu-card-padding, var(--eu-space-2) var(--eu-space-3));
        --_radius: var(--eu-card-radius, var(--eu-radius-sm));
        --_width: var(--eu-card-width, 100%);
    }

    section {
        border: var(--eu-card-container-border, 1px solid var(--_border));
        border-radius: var(--_radius);
        background: var(--eu-card-bg, transparent);
        color: var(--eu-card-color, inherit);
        width: var(--eu-card-container-width, 100%);
        overflow: hidden;

        header {
            padding: var(--_padding);
            border-bottom: var(--eu-card-header-border-bottom, 1px solid var(--_border));
            color: var(--eu-card-header-color, var(--eu-text-muted));
            background: var(--eu-card-header-bg, transparent);
            text-transform: var(--eu-card-header-text-transform, uppercase);
            font-size: var(--eu-card-header-font-size, 0.8em);
        }

        main {
            padding: var(--_padding);
        }
    }
`;