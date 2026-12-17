import { css } from 'lit';

export const styles = css`
    :host {
        display: flex;
        white-space: nowrap;
        position: relative;
        height: fit-content;
        width: fit-content;
        margin: var(--eu-dapi-margin, 0);
        color: var(--eu-dapi-color, inherit);
        font-size: var(--eu-dapi-font-size, inherit);

        --_border: var(--eu-separation);
    }

    section {
        position: absolute;
        top: 100%;
        left: 0;
        z-index: auto;
        border: 1px solid var(--_border);
        border-radius: var(--eu-radius-sm);
        padding: var(--eu-dapi-padding, var(--eu-space-4));
        background: var(--eu-dapi-bg, var(--eu-surface));
        box-shadow: var(--eu-shadow-sm);
    }
`;