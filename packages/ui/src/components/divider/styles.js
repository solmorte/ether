import { css } from 'lit';

export const styles = css`
    :host {
        display: var(--eu-dv-display, flex);
        width: var(--eu-dv-width, 100%);
        align-items: var(--eu-dv-align-items, center);
        justify-content: var(--eu-dv-justify-content, center);
        height: var(--eu-dv-height, auto);

        --_line-color: var(--eu-dv-line-color, var(--eu-separation));
        --_line-thickness: var(--eu-dv-line-thickness, 1px);
        --_text-color: var(--eu-dv-text-color, var(--eu-text-muted));
        --_text-size: var(--eu-dv-text-size, var(--eu-text-md));
        --_size: var(--eu-dv-length, 80%);
        --_margin: var(--eu-dv-margin, var(--eu-space-5));
    }

    :host([orientation="vertical"]) {
        height: var(--eu-dv-vertical-height, 100%);
        width: var(--eu-dv-vertical-width, fit-content);
    }

    .wrapper {
        width: var(--_size);
        display: var(--eu-dv-wrapper-display, flex);
        align-items: var(--eu-dv-wrapper-align-items, center);
        justify-content: var(--eu-dv-wrapper-justify-content, center);
        
        &.vertical {
            height: var(--eu-dv-vertical-length, var(--_size));
            flex-direction: var(--eu-dv-vertical-flex-direction, column);

            .label {
                padding: var(--eu-dv-vertical-label-padding, var(--eu-space-4) 0);
            }
        }

        hr {
            border: var(--eu-dv-line-border, none);
            width: var(--eu-dv-line-width, 100%);
            height: var(--eu-dv-line-height, var(--_line-thickness));
            background: var(--eu-dv-line-bg, var(--_line-color));
            margin: var(--eu-dv-line-margin, var(--_margin) 0);

            &.vertical {
                width: var(--eu-dv-vertical-line-width, var(--_line-thickness));
                height: var(--eu-dv-vertical-line-height, 100%);
                margin: var(--eu-dv-vertical-line-margin, 0 var(--_margin));

                &.dashed {
                    border-top: var(--eu-dv-vertical-dashed-border-top, none);
                    border-left: var(--eu-dv-vertical-dashed-border, var(--_line-thickness) dashed var(--_line-color));
                }
            }
            
            &.dashed {
                background: var(--eu-dv-dashed-bg, none);
                border-top: var(--eu-dv-dashed-border, var(--_line-thickness) dashed var(--_line-color));
            }
        }
        
        .label {
            color: var(--_text-color);
            padding: var(--eu-dv-label-padding, 0 var(--eu-space-4));
            white-space: var(--eu-dv-label-white-space, nowrap);
            font-size: var(--_text-size);
        }
    }
`;