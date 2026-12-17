import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An easy way to display multiple versions of something in a small space.
 * 
 * @tagname eu-content-switcher
 * @slot pages - The switchable content panels (each should have a data-label)
 * 
 * @cssprop [--eu-cosw-bg] - Panel background color.
 * @cssprop [--eu-cosw-color] - Component text color.
 * @cssprop [--eu-cosw-active-color] - Active tab indicator color.
 * @cssprop [--eu-cosw-padding] - Content area padding.
 * @cssprop [--eu-cosw-margin] - Component margin.
 * @cssprop [--eu-cosw-font-size] - Component text size.
 * @csspart container - The switcher container.
 * @csspart tablist - The row of tabs.
 * @csspart tab - A tab element.
 * @csspart tab-control - The tab's native button.
 * @csspart content - The active content area.
 */
export class EtherContentSwitcher extends LitElement {
    static properties = {
        activeIndex: { type: Number, attribute: 'active-index', reflect: true},
        label: { type: String },
        _pages: { state: true }
    }

    static styles = [base, styles];

    constructor() {
        super();
        this.activeIndex = 0;
        this.label = "Content switcher";
        this._pages = [];
    }

    _handleSlotChange(e) {
        const slot = e.target;
        this._pages = slot.assignedElements({ flatten: true });
        this._updateVisibility();
    }

    _selectPage(i) {
        this.activeIndex = i;
        this._updateVisibility();
        this.dispatchEvent(new CustomEvent('eu-change', {
            detail: { index: this.activeIndex },
            bubbles: true,
            composed: true
        }));
    }

    _updateVisibility() {
        this._pages.forEach((page, index) => {
            const isSelected = index === this.activeIndex;
            page.hidden = !isSelected;
            page.setAttribute("role", "tabpanel");
        });
        this._tabs.forEach(tab => {
            tab.classList.toggle('active', tab.ariaSelected == true);
        });
    }

    get _tabs() {
        return this.renderRoot.querySelectorAll("[role='tab']");
    }

    _handleKeyDown(e) {
        if (!this._tabs.length) return;

        
    }

    render() {
        return html`
            <section part="container" aria-label="${this.label}">
                <div role="tablist" part="tablist">
                    ${
                        this._pages.map((page, index) => {
                            const isSelected = index === this.activeIndex;
                            const tabLabel = page.getAttribute('data-label') || `Option ${index + 1}`;

                            return html`
                                <eu-button @keydown=${this._handleKeyDown} type="subtle" role="tab" part="tab" exportparts="control:tab-control" aria-selected=${isSelected} @click=${() => this._selectPage(index)}>${tabLabel}</eu-button>
                            `;
                        })
                    }
                </div>
                <div part="content" class="pages-container">
                    <slot name="pages" @slotchange="${this._handleSlotChange}"></slot>
                </div>
            </section>
        `;
    }
}