import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';
import { EtherTooltipMixin } from '../tooltip/EtherTooltip.js';

/**
 * A simple toggle switch.
 * 
 * @tagname eu-toggle
 * @cssprop [--eu-toggle-border-color] - Toggle track and handle color.
 * @cssprop [--eu-toggle-padding] - Space around the toggle handle.
 * @cssprop [--eu-toggle-checked-track-bg] - Checked track background color.
 * @cssprop [--eu-toggle-checked-border-color] - Checked track border color.
 * @cssprop [--eu-toggle-margin] - Toggle margin.
 * @csspart control - The native checkbox input.
 */
export class EtherToggle extends EtherTooltipMixin(LitElement) {
    static properties = {
        /**
         * Whether the toggle is checked.
         * @type { boolean }
         */
        checked: { type: Boolean, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.checked = false;
    }

    _handleChange(e) {
        this.checked = e.target.checked;
    }

    render() {
        return html`
            <input part="control" type="checkbox" .checked=${this.checked} @change=${this._handleChange}/>
        `;
    }
}