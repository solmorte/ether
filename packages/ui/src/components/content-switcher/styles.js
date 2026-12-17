import { css } from 'lit';

export const styles = css`
    :host {
        width: var(--_width);
        margin: var(--eu-cosw-margin, 0);
        color: var(--eu-cosw-color, inherit);
        font-size: var(--eu-cosw-font-size, inherit);

        --_active-color: var(--eu-cosw-active-color, var(--eu-accent));
        --_borders: var(--eu-separation);
        --_radius: var(--eu-radius-sm);
        --_pages-padding: var(--eu-cosw-padding, var(--eu-space-4));
        --_width: 100%;
    }

    section {
        border: 1px solid var(--_borders);
        border-radius: var(--_radius);
        background: var(--eu-cosw-bg, transparent);

        [role="tablist"] {
            width: 100%;
            display: flex;
            background: transparent;
            border-bottom: 1px solid var(--_borders);

            [role="tab"] {
                --eu-btn-padding: 0 var(--eu-space-4);
                --eu-btn-bg: transparent;
                --eu-btn-color: inherit;

                color: inherit;
                background: transparent;
                border: 0;
                border-bottom: 1px solid transparent;
                position: relative;
            
                &[aria-selected="true"]::after {
                    content: "";
                    display: block;
                    width: 100%;
                    height: 1px;
                    position: absolute;
                    top: 100%;
                    left: 0;
                    background: var(--_active-color);
                }
            }
        }

        .pages-container {
            padding: var(--_pages-padding);
            background: transparent;
        }
    }

    
`;