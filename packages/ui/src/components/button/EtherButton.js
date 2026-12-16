import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A customizable button element.
 * 
 * @tagname eu-button
 * 
 * @cssprop [--eu-btn-bg=var(--eu-primary)] - Background color of the button.
 * @cssprop [--eu-btn-color=var(--eu-text)] - Text and icon color.
 * @cssprop [--eu-btn-gap=var(--eu-space-2)] - Space between slotted items (e.g., an icon and text).
 * @cssprop [--eu-btn-border=1px solid var(--eu-btn-border-color)] - Shorthand border styling for the button.
 * @cssprop [--eu-btn-border-color=var(--eu-btn-bg)] - Border color of the button.
 * @cssprop [--eu-btn-border-thickness=1px] - Border width of the button.
 * @cssprop [--eu-btn-border-style=solid] - Border line style (e.g., solid, dashed, none).
 * @cssprop [--eu-btn-radius=var(--eu-radius-sm)] - Corner border radius of the button.
 * @cssprop [--eu-btn-padding=0 var(--eu-space-4)] - Internal padding around the button content.
 * @cssprop [--eu-btn-width=fit-content] - Width of the button.
 * @cssprop [--eu-btn-height=var(--eu-size-md)] - Height of the button.
 * @cssprop [--eu-btn-transition-length=var(--eu-transition)] - Duration of the hover background transition.
 * @cssprop [--eu-btn-host-display=flex] - Display mode of the custom element.
 * @cssprop [--eu-btn-display=flex] - Display mode of the internal button.
 * @cssprop [--eu-btn-min-width=0] - Minimum width of the internal button.
 * @cssprop [--eu-btn-align-items=center] - Cross-axis alignment of button content.
 * @cssprop [--eu-btn-justify-content=center] - Main-axis alignment of button content.
 * @cssprop [--eu-btn-cursor=pointer] - Cursor shown over the button.
 * @cssprop [--eu-btn-transition=background-color var(--eu-btn-transition-length) ease] - Button transition shorthand.
 * @cssprop [--eu-btn-hover-bg=color-mix(in oklch, var(--eu-btn-bg) 85%, var(--eu-btn-color))] - Hover background color.
 * @cssprop [--eu-btn-primary-bg=var(--eu-primary)] - Primary button background color.
 * @cssprop [--eu-btn-primary-color=var(--eu-bg)] - Primary button text color.
 * @cssprop [--eu-btn-primary-danger-bg=var(--eu-danger)] - Danger primary background color.
 * @cssprop [--eu-btn-secondary-bg=color-mix(in oklch, var(--eu-secondary) 40%, transparent)] - Secondary button background color.
 * @cssprop [--eu-btn-secondary-border-color=var(--eu-secondary)] - Secondary button border color.
 * @cssprop [--eu-btn-secondary-danger-color=var(--eu-danger)] - Danger secondary text color.
 * @cssprop [--eu-btn-secondary-danger-bg=color-mix(in oklch, var(--eu-danger) 20%, transparent)] - Danger secondary background color.
 * @cssprop [--eu-btn-secondary-danger-border-color=var(--eu-danger)] - Danger secondary border color.
 * @cssprop [--eu-btn-ghost-bg=transparent] - Ghost button background color.
 * @cssprop [--eu-btn-ghost-border-color=var(--eu-separation)] - Ghost button border color.
 * @cssprop [--eu-btn-ghost-border-style=dashed] - Ghost button border style.
 * @cssprop [--eu-btn-ghost-danger-border-color=var(--eu-danger)] - Danger ghost border color.
 * @cssprop [--eu-btn-ghost-danger-color=var(--eu-danger)] - Danger ghost text color.
 * @cssprop [--eu-btn-subtle-bg=transparent] - Subtle button background color.
 * @cssprop [--eu-btn-subtle-danger-color=var(--eu-danger)] - Danger subtle text color.
 * @cssprop [--eu-btn-flush-bg=transparent] - Flush button background color.
 * @cssprop [--eu-btn-flush-radius=0] - Flush button corner radius.
 * @cssprop [--eu-btn-flush-width=100%] - Flush button width.
 * @cssprop [--eu-btn-flush-danger-color=var(--eu-danger)] - Danger flush text color.
 * @cssprop [--eu-btn-icon-aspect-ratio=1/1] - Aspect ratio of icon-only buttons.
 * @cssprop [--eu-btn-inner-width=100%] - Width of the native button inside the component.
 * @cssprop [--eu-btn-inner-height=100%] - Height of the native button inside the component.
 * @cssprop [--eu-btn-primary-border-thickness=0] - Primary button border thickness.
 * @cssprop [--eu-btn-align-start=flex-start] - Content alignment for `align="start"`.
 * @cssprop [--eu-btn-align-end=flex-end] - Content alignment for `align="end"`.
 * @cssprop [--eu-btn-align-between=space-between] - Content alignment for `align="between"`.
 */

export class EtherButton extends LitElement {
    static properties = {
        /**
         * The type of button.
         * @type {'primary' | 'secondary' | 'ghost' | 'subtle' | 'flush'}
         */
        type: { type: String, reflect: true },
        /**
         * Where the button content is anchored.
         * @type {'start' | 'center' | 'end' | 'between'}
         */
        align: { type: String, reflect: true },
        /**
         * Reddens the button in its specified style.
         * @type { boolean }
         */
        danger: { type: Boolean },
        /**
         * Appends a loader to the button.
         * @type { boolean }
         */
        loading: { type: Boolean },
        /**
         * Whether the button is only an icon.
         * @type { boolean }
         */
        icon: { type: Boolean },
        /**
         * Whether the button is disabled for the user.
         * @type { boolean }
         */
        disabled: { type: Boolean }
    }

    static styles = [base, styles];

    constructor() {
        super();
        this.type = 'primary';
        this.align = 'center';
        this.disabled = false;
    }

    render() {
        return html`
            <button ?disabled=${this.disabled}>
                <eu-loader ?hidden="${!this.loading}"></eu-loader>
                <slot ?hidden="${this.icon && this.loading}"></slot>
            </button>
        `;
    }
}