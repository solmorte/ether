import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A visual separator line used to divide content horizontally or vertically.
 * 
 * @tagname eu-divider
 * @slot - Optional text displayed in the center of the divider.
 * 
 * @cssprop [--eu-dv-line-color] - Divider line color.
 * @cssprop [--eu-dv-color] - Label text color.
 * @cssprop [--eu-dv-length] - Divider line length.
 * @cssprop [--eu-dv-margin] - Spacing around the line.
 * @cssprop [--eu-dv-font-size] - Label text size.
 * @csspart wrapper - The divider layout.
 * @csspart base - A divider line (legacy part name).
 * @csspart line - A divider line.
 * @csspart label - The optional label.
 */
export class EtherDivider extends LitElement {
    static properties = {
        /**
         * Direction of the divider line.
         * @type {'horizontal' | 'vertical'}
         */
        orientation: { type: String },
        /**
         * Renders the divider as a dashed line instead of solid.
         * @type { boolean }
         */
        dashed: { type: Boolean },
        /** @internal */
        _hasLabel: { state: true}
    }

    static styles = [base, styles];

    constructor() {
        super();
        this.orientation = 'horizontal';
        this.size = '80%';
        this.dashed = false;
        this._hasLabel = false;
    }

    _onSlotChange(e) {
        const nodes = e.target.assignedNodes({ flatten: true });
        this._hasLabel = nodes.some((n) => n.textContent.trim().length > 0 || n.nodeType === Node.ELEMENT_NODE);
    }

    render() {
        const classes = [
            this.dashed ? 'dashed' : '',
            this.orientation === 'vertical' ? 'vertical' : ''
        ].filter(Boolean).join(' ');

        return html`
            <div part="wrapper" class="wrapper ${this.orientation}">
                <hr part="base line" class="${classes}">
                <span part="label" class="label" ?hidden=${!this._hasLabel}>
                    <slot @slotchange=${this._onSlotChange}></slot>
                </span>
                <hr part="base line" class="${classes}" ?hidden=${!this._hasLabel}>
            </div>
        `;
    }
}