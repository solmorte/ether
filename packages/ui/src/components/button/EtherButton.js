import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';
import { EtherTooltipMixin } from '../tooltip/EtherTooltip.js';

/**
 * A customizable button element.
 * 
 * @tagname eu-button
 * 
 * @cssprop [--eu-btn-bg] - Button background color.
 * @cssprop [--eu-btn-color] - Button text and icon color.
 * @cssprop [--eu-btn-padding] - Button content padding.
 * @cssprop [--eu-btn-margin] - Button margin.
 * @cssprop [--eu-btn-font-size] - Button text size.
 * @cssprop [--eu-btn-gap] - Space between slotted items.
 * @csspart control - The native button element.
 */

export class EtherButton extends EtherTooltipMixin(LitElement) {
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
            <button part="control" ?disabled=${this.disabled}>
                <eu-loader ?hidden="${!this.loading}"></eu-loader>
                <slot ?hidden="${this.icon && this.loading}"></slot>
            </button>
        `;
    }
}