import { css } from 'lit';

export const styles = css`
    :host {
        position: relative;
        margin: var(--eu-loader-margin, 0);
        height: var(--eu-loader-height, 1em);
        width: var(--eu-loader-width, 1em);
        color: var(--eu-loader-color, currentColor);
    }

    svg {
        animation: rotate 2s linear infinite;
        height: 100%;
        width: 100%;
        transform-origin: center center;
    }

    .path {
        stroke-dasharray: 1, 200;
        stroke-dashoffset: 0;
        animation: dash 1.5s ease-in-out infinite;
        stroke-linecap: round;
        stroke: currentColor;
        stroke-width: 8;
        stroke-miterlimit: 10;
    }

    @keyframes rotate {
        100% { transform: rotate(360deg); }
    }

    @keyframes dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
`;