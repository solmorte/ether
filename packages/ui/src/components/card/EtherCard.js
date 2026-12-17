import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A container element used to separate content from the main document layer.
 * 
 * @tagname eu-card
 * @slot - Card content.
 * @cssprop [--eu-card-bg] - Card background color.
 * @cssprop [--eu-card-color] - Card text color.
 * @cssprop [--eu-card-container-border] - Card container border.
 * @cssprop [--eu-card-host-width] - Card width.
 * @cssprop [--eu-card-padding] - Header and body padding.
 * @cssprop [--eu-card-margin] - Card margin.
 * @cssprop [--eu-card-font-size] - Card text size.
 * @csspart container - The card container.
 * @csspart header - The card header.
 * @csspart content - The card body.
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
            <section part="container">
                <header part="header" ?hidden=${!showHeader}>
                    <slot name="header" @slotchange=${this._handleHeaderSlotChange}>${this.label}</slot>
                </header>
                <main part="content">
                    <slot></slot>
                </main>
            </section>
        `;
    }
}