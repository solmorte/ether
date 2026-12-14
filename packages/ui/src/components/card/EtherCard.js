import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A container element used to separate content from the main document layer.
 * 
 * @tagname eu-card
 * @slot - Card content.
 */
export class EtherCard extends LitElement {
    static properties = {
        label: { type: String, reflect: true },
        _hasHeader: { state: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this._hasHeader = false;
    }

    _handleHeaderSlotChange(e) {
        const slot = e.target;
        const nodes = slot.assignedNodes({ flatten: true }).filter(
            (node) => node.nodeType === Node.ELEMENT_NODE || node.textContent.trim()
        );
        this._hasHeader = nodes.length > 0;
    }

    render() {
        const showHeader = Boolean(this.label) || this._hasHeader;
        return html`
            <section>
                <header ?hidden=${!showHeader}>
                    <slot name="header" @slotchange=${this._handleHeaderSlotChange}>${this.label}</slot>
                </header>
                <main>
                    <slot></slot>
                </main>
            </section>
        `;
    }
}