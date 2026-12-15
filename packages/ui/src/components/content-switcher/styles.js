import { css } from 'lit';

export const styles = css`
    :host {
        width: var(--eu-cosw-host-width, var(--_width));

        --_width: var(--eu-cosw-width, 100%);
        --_active-color: var(--eu-cosw-active-color, var(--eu-accent));
        --_tab-hover: var(--eu-cosw-tab-hover, color-mix(in oklch, transparent 85%, var(--eu-hover-dir)));
        --_borders: var(--eu-cosw-border, var(--eu-separation));
        --_radius: var(--eu-cosw-radius, var(--eu-radius-sm));
        --_tab-padding: var(--eu-cosw-tab-padding, var(--eu-space-3) var(--eu-space-4));
        --_pages-padding: var(--eu-cosw-page-padding, var(--eu-space-3) var(--eu-space-4));
    }

    section {
        border: var(--eu-cosw-container-border, 1px solid var(--_borders));
        border-radius: var(--_radius);
        background: var(--eu-cosw-bg, transparent);

        [role="tablist"] {
            width: var(--eu-cosw-tablist-width, 100%);
            display: var(--eu-cosw-tablist-display, flex);
            background: var(--eu-cosw-tablist-bg, transparent);
            border-bottom: var(--eu-cosw-tablist-border-bottom, 1px solid var(--_borders));

            [role="tab"] {
                --eu-btn-padding: var(--eu-cosw-tab-padding, inherit);
                --eu-btn-hover-bg: var(--eu-cosw-tab-hover, inherit);

                color: var(--eu-cosw-tab-color, inherit);
                background: var(--eu-cosw-tab-bg, transparent);
                border: var(--eu-cosw-tab-border, none);
                border-bottom: var(--eu-cosw-tab-border-bottom, 1px solid transparent);
                position: var(--eu-cosw-tab-position, relative);
            
                &[aria-selected="true"]::after {
                    content: var(--eu-cosw-indicator-content, "");
                    display: var(--eu-cosw-indicator-display, block);
                    width: var(--eu-cosw-indicator-width, 100%);
                    height: var(--eu-cosw-indicator-height, 1px);
                    position: var(--eu-cosw-indicator-position, absolute);
                    top: var(--eu-cosw-indicator-top, 100%);
                    left: var(--eu-cosw-indicator-left, 0);
                    background: var(--eu-cosw-indicator-color, var(--_active-color));
                }
            }
        }

        .pages-container {
            padding: var(--eu-cosw-page-padding, var(--_pages-padding));
            background: var(--eu-cosw-page-bg, transparent);
        }
    }

    
`;