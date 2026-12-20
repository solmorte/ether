import { css } from 'lit';

export const styles = css`
    :host {
        display: flex;
        flex-direction: column;
        gap: var(--eu-progress-gap, var(--eu-space-2));
        width: 100%;

        --_indicator-color: var(--eu-progress-indicator-color, var(--eu-accent));
        --_track-color: var(--eu-progress-track-color, var(--eu-separation));
        --_percentage: 0%;
    }

    .indicator {
        position: relative;
        display: block;
        width: 100%;
        height: var(--eu-progress-height, var(--eu-space-2));
        overflow: hidden;
        border-radius: var(--eu-radius-full);
        background: var(--_track-color);
    }

    .fill {
        width: var(--_percentage);
        height: 100%;
        border-radius: inherit;
        background: var(--_indicator-color);
        transition: width var(--eu-transition) ease;
    }

    .value {
        display: none;
    }

    :host(:not([type="circle"])) .indicator {
        width: 100%;
    }

    :host([type="circle"]) .indicator {
        display: grid;
        place-items: center;
        width: var(--eu-progress-size, 4rem);
        height: var(--eu-progress-size, 4rem);
        overflow: visible;
        border-radius: 50%;
        background: conic-gradient(
            var(--_indicator-color) var(--_percentage),
            var(--_track-color) 0
        );
    }

    :host([type="circle"]) .indicator::before {
        position: absolute;
        inset: 0.4rem;
        border-radius: 50%;
        background: var(--eu-bg);
        content: "";
    }

    :host([type="circle"]) .fill {
        display: none;
    }

    :host([type="circle"]) .value {
        z-index: 1;
        display: block;
    }
`;