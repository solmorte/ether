import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import '../icon/ether-icon.js';
import { styles } from './styles.js';

const typeIcons = {
    success: "check-circle",
    warning: "alert-triangle",
    danger: "x-circle",
    note: "info-circle",
    tip: "lightbulb"
};

/**
 * Description placeholder.
 * 
 * @tagname eu-callout
 * @slot icon - Slot to display an icon in the header.
 * @slot - Default slot for main callout content.
 * @cssprop [--eu-callout-color] - Accent color.
 * @cssprop [--eu-callout-bg] - Callout background color.
 * @cssprop [--eu-callout-text-color] - Body text color.
 * @cssprop [--eu-callout-padding] - Header and body padding.
 * @cssprop [--eu-callout-margin] - Callout margin.
 * @cssprop [--eu-callout-font-size] - Callout text size.
 * @csspart wrapper - The callout container.
 * @csspart header - The callout header.
 * @csspart content - The callout body.
 */
export class EtherCallout extends LitElement {
    static properties = {
        /**
         * The type of callout.
         * @type {'success' | 'warning' | 'danger' | 'note' | 'tip'}
         */
        type: { type: String, reflect: true},
        /**
         * The text content in the header of the callout.
         * @type { string }
         */
        title: { type: String, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this._defaultIcon = null;
        this._defaultIconName = null;
        this._onIconSlotChange = () => this._syncPresetIcon();
    }

    firstUpdated() {
        this.renderRoot.querySelector('slot[name="icon"]').addEventListener('slotchange', this._onIconSlotChange);
        this._syncPresetIcon();
    }

    updated(changedProperties) {
        if (changedProperties.has('type')) {
            this._syncPresetIcon();
        }
    }

    _syncPresetIcon() {
        const hasCustomIcon = Array.from(this.children).some(child => child.slot === 'icon' && child !== this._defaultIcon);

        if (hasCustomIcon) {
            this._defaultIcon?.remove();
            this._defaultIcon = null;
            this._defaultIconName = null;
            return;
        }

        const iconName = typeIcons[this.type] || typeIcons.note;
        if (this._defaultIconName === iconName && this._defaultIcon?.isConnected) {
            return;
        }

        this._defaultIcon?.remove();
        this._defaultIcon = document.createElement('eu-icon');
        this._defaultIcon.slot = 'icon';
        this._defaultIcon.textContent = iconName;
        this.append(this._defaultIcon);
        this._defaultIconName = iconName;
    }

    _renderTitle() {
        return this.title || this.type.substring(0, 1).toUpperCase() + this.type.substring(1);
    }

    render() {
        return html`
            <div part="wrapper" class="wrapper">
                <header part="header">
                <slot name="icon"></slot>
                    <b class="title">${this._renderTitle()}</b>
                </header>
                <main part="content">
                    <slot></slot>
                </main>
            </div>
        `;
    }
}