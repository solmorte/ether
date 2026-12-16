import { css } from 'lit';

export const styles = css`
    :host {
        display: var(--eu-dapi-display, flex);
        white-space: var(--eu-dapi-white-space, nowrap);
        position: var(--eu-dapi-position, relative);
        height: var(--eu-dapi-height, fit-content);
        width: var(--eu-dapi-width, fit-content);

        --_border: var(--eu-dapi-border, var(--eu-separation));
    }

    section {
        position: var(--eu-dapi-popup-position, absolute);
        top: var(--eu-dapi-popup-top, 100%);
        left: var(--eu-dapi-popup-left, 0);
        z-index: var(--eu-dapi-popup-z-index, auto);
        border: var(--eu-dapi-popup-border, 1px solid var(--_border));
        border-radius: var(--eu-dapi-popup-radius, var(--eu-radius-sm));
        padding: var(--eu-dapi-popup-padding, var(--eu-space-4));
        background: var(--eu-dapi-popup-bg, var(--eu-surface));
        box-shadow: var(--eu-dapi-popup-shadow, var(--eu-shadow-sm));
    }
`;