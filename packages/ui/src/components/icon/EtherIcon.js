import { LitElement, html } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';
import { EtherTooltipMixin } from '../tooltip/EtherTooltip.js';

let cachedIconSheet = null;

function getIconStylesheet() {
    if (cachedIconSheet) return cachedIconSheet;

    // find icon stylesheet in document head
    const linkSheet = Array.from(document.styleSheets).find(
        (sheet) => sheet.href && sheet.href.includes('ether-icons')
    );

    if (linkSheet) {
        try {
            const sheet = new CSSStyleSheet();
            const rules = Array.from(linkSheet.cssRules)
                .map((rule) => rule.cssText)
                .join('\n')
                .replace(/url\(([^)]+)\)/g, (_, value) => {
                    const url = value.trim().replace(/^(['"])(.*)\1$/, '$2');
                    return `url("${new URL(url, linkSheet.href).href}")`;
                });
            sheet.replaceSync(rules);
            cachedIconSheet = sheet;
        } catch (e) {
            console.warn('Could not read icon stylesheet rules:', e);
        }
    }

    return cachedIconSheet;
}

/**
 * An element used to display an icon from Ether Icons.
 * 
 * @tagname eu-icon
 * @slot - Name of the icon.
 * @cssprop [--eu-icon-color=inherit] - Icon color.
 * @cssprop [--eu-icon-size=1.2em] - Icon font size.
 * @cssprop [--eu-icon-margin=0] - Icon margin.
 * @csspart icon - The icon glyph.
 */
export class EtherIcon extends EtherTooltipMixin(LitElement) {
    static properties = {
        _name: { state: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this._name = '';
    }

    // get inner text before lit overwrites children
    connectedCallback() {
        super.connectedCallback();
        const root = this.renderRoot;
        if (root instanceof ShadowRoot) {
            const iconSheet = getIconStylesheet();
            if (iconSheet && !root.adoptedStyleSheets.includes(iconSheet)) {
                root.adoptedStyleSheets = [...root.adoptedStyleSheets, iconSheet];
            }
        }
        if (!this._name) {
            this._name = this.textContent.trim();
            this.textContent = '';
        }
    }

    render() {
        return html`
            <i
                part="icon"
                class=${this._name ? `ei ei-${this._name}` : ''}
                aria-hidden="true"
            ></i>
        `;
    }
}