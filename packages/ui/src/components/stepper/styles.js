import { css } from 'lit';

export const styles = css`
    :host {
        display: flex;
        align-items: center;
        width: var(--_width);
        gap: var(--_gap);

        --_width: var(--eu-stepper-width, fit-content);
        --_gap: var(--eu-stepper-gap, var(--eu-space-2));
        --_btn-size: var(--eu-stepper-btn-size, 1.4em);
    }

    eu-input {
        flex: 1 1 auto;
        min-width: 1em;
        --eu-input-align: center;
    }

    eu-button {
        flex: 0 0 auto;
        aspect-ratio: 1/1;
        height: var(--_btn-size);

        --eu-btn-padding: 0;
    }
`;