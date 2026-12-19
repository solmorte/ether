import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';
import { EtherTooltipMixin } from '../tooltip/EtherTooltip.js';

/**
 * A compact visual indicator.
 * 
 * @tagname eu-badge
 * 
 * @cssprop [--eu-badge-color] - Main color of the badge.
 */

export class EtherButton extends EtherTooltipMixin(LitElement) {
    static properties = {
        /**
         * An optional semantic color, can also style using --eu-badge-color.
         * 
         * @type { 'success' | 'warning' | 'danger' | 'tip' }
         */
        color: { type: String }
    }

    static styles = [base, styles];

    constructor() {
        super();
        
    }

    render() {
        return html`
            <slot></slot>
        `;
    }
}