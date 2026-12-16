import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A container element used to separate content from the main document layer.
 * 
 * @tagname eu-card
 * @slot - Card content.
 * @cssprop [--eu-card-host-width=var(--eu-card-width, 100%)] - Width of the custom element.
 * @cssprop [--eu-card-container-border=1px solid var(--eu-card-border, var(--eu-separation))] - Card container border.
 * @cssprop [--eu-card-container-width=100%] - Width of the card container.
 * @cssprop [--eu-card-header-border-bottom=1px solid var(--eu-card-border, var(--eu-separation))] - Header bottom border.
 * @cssprop [--eu-card-header-color=var(--eu-text-muted)] - Header text color.
 * @cssprop [--eu-card-header-bg=transparent] - Header background color.
 * @cssprop [--eu-card-header-text-transform=none] - Header text transformation.
 * @cssprop [--eu-card-header-font-size=var(--eu-text-sm)] - Header text size.
 * @cssprop [--eu-card-header-font-weight=600] - Header text weight.
 * @cssprop [--eu-card-color=inherit] - Card body text color.
 * @cssprop [--eu-card-bg=var(--eu-surface)] - Card body background color.
 * @cssprop [--eu-card-border=var(--eu-separation)] - Card border color.
 * @cssprop [--eu-card-width=100%] - Width of the card.
 * @cssprop [--eu-card-padding=var(--eu-space-4)] - Header and body padding.
 * @cssprop [--eu-card-radius=var(--eu-radius-sm)] - Card corner radius.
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