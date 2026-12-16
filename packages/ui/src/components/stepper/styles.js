import { css } from 'lit';

export const styles = css`
    :host {
        display: var(--eu-stepper-display, flex);
        align-items: var(--eu-stepper-align-items, center);
        width: var(--_width);
        gap: var(--_gap);

        --_width: var(--eu-stepper-width, fit-content);
        --_gap: var(--eu-stepper-gap, var(--eu-space-2));
        --_btn-size: var(--eu-stepper-btn-size, var(--eu-size-sm));
    }

    eu-input {
        flex: var(--eu-stepper-input-flex, 1 1 auto);
        min-width: var(--eu-stepper-input-min-width, 1em);
        --eu-input-align: var(--eu-stepper-input-align, center);
    }

    eu-button {
        flex: var(--eu-stepper-button-flex, 0 0 auto);
        aspect-ratio: var(--eu-stepper-button-aspect-ratio, 1/1);
        height: var(--_btn-size);

        --eu-btn-padding: var(--eu-stepper-button-padding, 0);
    }
`;