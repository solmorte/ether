import { css } from 'lit';

export const styles = css`
    :host {
        display: flex;
        align-items: center;
        width: fit-content;
        gap: var(--eu-stepper-gap, var(--eu-space-2));
        margin: var(--eu-stepper-margin, 0);
        color: var(--eu-stepper-color, inherit);
        font-size: var(--eu-stepper-font-size, inherit);

    }

    eu-input {
        flex: 1 1 auto;
        min-width: 1em;
    }

    eu-input::part(control) {
        text-align: center;
    }

    eu-button {
        flex: 0 0 auto;
        aspect-ratio: 1;
        height: var(--eu-size-sm);

        --eu-btn-padding: 0;
        --eu-btn-color: inherit;
    }
`;