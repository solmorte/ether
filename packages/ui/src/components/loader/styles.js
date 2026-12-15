import { css } from 'lit';

export const styles = css`
    :host {
        position: var(--eu-loader-position, relative);
        height: var(--eu-loader-height, 1em);
        width: var(--eu-loader-width, 1em);
        color: var(--eu-loader-color, currentColor);
    }

    svg {
        animation: var(--eu-loader-rotation, rotate 2s linear infinite);
        height: var(--eu-loader-svg-height, 100%);
        width: var(--eu-loader-svg-width, 100%);
        transform-origin: var(--eu-loader-transform-origin, center center);
        color: var(--eu-loader-svg-color, currentColor);
    }

    .path {
        stroke-dasharray: var(--eu-loader-stroke-dasharray, 1, 200);
        stroke-dashoffset: var(--eu-loader-stroke-dashoffset, 0);
        animation: var(--eu-loader-dash-animation, dash 1.5s ease-in-out infinite);
        stroke-linecap: var(--eu-loader-stroke-linecap, round);
        stroke: var(--eu-loader-stroke, currentColor);
        stroke-width: var(--eu-loader-stroke-width, 8);
        stroke-miterlimit: var(--eu-loader-stroke-miterlimit, 10);
    }

    @keyframes rotate {
        100% { transform: rotate(var(--eu-loader-rotation-angle, 360deg)); }
    }

    @keyframes dash {
        0% {
            stroke-dasharray: var(--eu-loader-dash-start-array, 1, 200);
            stroke-dashoffset: var(--eu-loader-dash-start-offset, 0);
        }
        50% {
            stroke-dasharray: var(--eu-loader-dash-middle-array, 89, 200);
            stroke-dashoffset: var(--eu-loader-dash-middle-offset, -35px);
        }
        100% {
            stroke-dasharray: var(--eu-loader-dash-end-array, 89, 200);
            stroke-dashoffset: var(--eu-loader-dash-end-offset, -124px);
        }
    }
`;