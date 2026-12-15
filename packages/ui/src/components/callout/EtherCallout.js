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
 * @tagname eu-loader
 * @slot icon - Slot to display an icon in the header.
 * @slot - Default slot for main callout content.
 * @cssprop [--eu-callout-host-width=var(--eu-callout-width, 100%)] - Width of the custom element.
 * @cssprop [--eu-callout-wrapper-width=100%] - Width of the callout wrapper.
 * @cssprop [--eu-callout-accent-border=var(--eu-space-2) solid var(--eu-callout-border-color)] - Left accent border.
 * @cssprop [--eu-callout-header-display=flex] - Header display mode.
 * @cssprop [--eu-callout-header-align-items=center] - Header item alignment.
 * @cssprop [--eu-callout-header-gap=var(--eu-space-2)] - Spacing between header items.
 * @cssprop [--eu-callout-header-color=var(--eu-accent)] - Header text and icon color.
 * @cssprop [--eu-callout-header-bg=transparent] - Header background color.
 * @cssprop [--eu-callout-header-border-bottom=none] - Header bottom border.
 * @cssprop [--eu-callout-main-color=inherit] - Callout body text color.
 * @cssprop [--eu-callout-main-bg=transparent] - Callout body background color.
 * @cssprop [--eu-callout-border=var(--eu-callout-border-thickness) solid var(--eu-callout-border-color)] - Callout wrapper border.
 * @cssprop [--eu-callout-border-thickness=1px] - Callout border thickness.
 * @cssprop [--eu-callout-border-color=var(--eu-accent)] - Callout border color.
 * @cssprop [--eu-callout-padding=var(--eu-space-3)] - Callout header and body padding.
 * @cssprop [--eu-callout-radius=var(--eu-radius-sm)] - Callout corner radius.
 * @cssprop [--eu-callout-width=100%] - Width of the callout.
 * @cssprop [--eu-callout-note-color=var(--eu-accent)] - Note callout accent color.
 * @cssprop [--eu-callout-tip-color=var(--eu-tip)] - Tip callout accent color.
 * @cssprop [--eu-callout-success-color=var(--eu-success)] - Success callout accent color.
 * @cssprop [--eu-callout-warning-color=var(--eu-warning)] - Warning callout accent color.
 * @cssprop [--eu-callout-danger-color=var(--eu-danger)] - Danger callout accent color.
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
            <div class="wrapper">
                <header>
                <slot name="icon"></slot>
                    <b class="title">${this._renderTitle()}</b>
                </header>
                <main>
                    <slot></slot>
                </main>
            </div>
        `;
    }
}