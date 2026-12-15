import { css } from 'lit';

export const styles = css`
    :host {
        display: var(--eu-toggle-display, inline-box);
        position: var(--eu-toggle-position, relative);
        padding: var(--eu-toggle-host-padding, 0);
        height: var(--eu-toggle-height, calc(1em + (var(--_padding) * 2) + (var(--_border-thickness) * 2)));
        width: var(--eu-toggle-width, calc(2em + (var(--_padding) * 2) + (var(--_border-thickness) * 2)));
        flex-shrink: var(--eu-toggle-flex-shrink, 0);
        border-radius: var(--eu-toggle-radius, var(--eu-radius-full));

        --_border-color: var(--eu-toggle-border-color, var(--eu-separation));
        --_border-thickness: var(--eu-toggle-border-thickness, 1px);
        --_padding: var(--eu-toggle-padding, var(--eu-space-1));
        --_handle: var(--eu-to);

        &:host(:hover) {
            --_border-color: var(--eu-toggle-hover-border-color, var(--eu-secondary));
        }
    }

    input[type="checkbox"] {
        height: var(--eu-toggle-input-height, 100%);
        width: var(--eu-toggle-input-width, 100%);
        margin: var(--eu-toggle-input-margin, 0);
        font-size: var(--eu-toggle-input-font-size, inherit);
        appearance: var(--eu-toggle-input-appearance, none);
        cursor: var(--eu-toggle-input-cursor, pointer);

        --_border: var(--eu-toggle-border, var(--_border-thickness) solid var(--_border-color));

        &::before {
            content: var(--eu-toggle-track-content, "");
            display: var(--eu-toggle-track-display, block);
            height: var(--eu-toggle-track-height, 100%);
            width: var(--eu-toggle-track-width, 100%);
            border: var(--_border);
            border-radius: var(--eu-toggle-track-radius, var(--eu-radius-full));
            transition: var(--eu-toggle-track-transition, all var(--eu-transition) ease);
            position: var(--eu-toggle-track-position, absolute);
        }

        &::after {
            content: var(--eu-toggle-handle-content, "");
            display: var(--eu-toggle-handle-display, block);
            height: var(--eu-toggle-handle-height, calc(100% - (var(--_padding) * 2) - (var(--_border-thickness) * 2)));
            aspect-ratio: var(--eu-toggle-handle-aspect-ratio, 1/1);
            background: var(--eu-toggle-handle-bg, var(--_border-color));
            position: var(--eu-toggle-handle-position, absolute);
            border-radius: var(--eu-toggle-handle-radius, var(--eu-radius-full));
            margin: var(--eu-toggle-handle-margin, calc(var(--_padding) + var(--_border-thickness)));
            transition: var(--eu-toggle-handle-transition, all var(--eu-transition) ease);
        }

        &:checked {
            --_border-color: var(--eu-toggle-checked-border-color, var(--eu-accent));

            &:before {
                background: var(--eu-toggle-checked-track-bg, color-mix(in oklch, var(--eu-secondary) 40%, transparent));
            }

            &::after {
                transform: var(--eu-toggle-checked-handle-transform, translateX(100%));
            }
        }
    }
`;