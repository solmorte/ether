import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An element used to display an icon from Ether Icons.
 * 
 * @tagname eu-toggle
 * @cssprop [--eu-toggle-border=var(--eu-toggle-border-thickness) solid var(--eu-toggle-border-color)] - Shorthand border styling for the toggle track.
 * @cssprop [--eu-toggle-border-color=var(--eu-separation)] - Border and handle color of the toggle.
 * @cssprop [--eu-toggle-border-thickness=1px] - Border width of the toggle track.
 * @cssprop [--eu-toggle-padding=var(--eu-space-1)] - Internal spacing between the track border and the toggle handle.
 * @cssprop [--eu-toggle-display=inline-box] - Display mode of the custom element.
 * @cssprop [--eu-toggle-position=relative] - Positioning mode of the custom element.
 * @cssprop [--eu-toggle-host-padding=0] - Outer padding of the custom element.
 * @cssprop [--eu-toggle-height=calculated from font size, padding, and border] - Toggle height.
 * @cssprop [--eu-toggle-width=calculated from font size, padding, and border] - Toggle width.
 * @cssprop [--eu-toggle-flex-shrink=0] - Flex shrinking behavior.
 * @cssprop [--eu-toggle-radius=var(--eu-radius-full)] - Outer corner radius.
 * @cssprop [--eu-toggle-hover-border-color=var(--eu-secondary)] - Border color on hover.
 * @cssprop [--eu-toggle-input-margin=0] - Native checkbox margin.
 * @cssprop [--eu-toggle-input-font-size=inherit] - Native checkbox font size.
 * @cssprop [--eu-toggle-input-appearance=none] - Native checkbox appearance.
 * @cssprop [--eu-toggle-input-cursor=pointer] - Cursor shown over the checkbox.
 * @cssprop [--eu-toggle-input-height=100%] - Native checkbox height.
 * @cssprop [--eu-toggle-input-width=100%] - Native checkbox width.
 * @cssprop [--eu-toggle-track-display=block] - Track pseudo-element display mode.
 * @cssprop [--eu-toggle-track-content=""] - Track pseudo-element content.
 * @cssprop [--eu-toggle-track-height=100%] - Track height.
 * @cssprop [--eu-toggle-track-width=100%] - Track width.
 * @cssprop [--eu-toggle-track-radius=var(--eu-radius-full)] - Track corner radius.
 * @cssprop [--eu-toggle-track-transition=all var(--eu-transition) ease] - Track transition.
 * @cssprop [--eu-toggle-track-position=absolute] - Track positioning mode.
 * @cssprop [--eu-toggle-handle-display=block] - Handle pseudo-element display mode.
 * @cssprop [--eu-toggle-handle-height=calculated from track size, padding, and border] - Handle height.
 * @cssprop [--eu-toggle-handle-aspect-ratio=1/1] - Handle aspect ratio.
 * @cssprop [--eu-toggle-handle-bg=var(--eu-toggle-border-color)] - Handle background color.
 * @cssprop [--eu-toggle-handle-position=absolute] - Handle positioning mode.
 * @cssprop [--eu-toggle-handle-radius=var(--eu-radius-full)] - Handle corner radius.
 * @cssprop [--eu-toggle-handle-margin=calculated from padding and border] - Handle margin.
 * @cssprop [--eu-toggle-handle-transition=all var(--eu-transition) ease] - Handle transition.
 * @cssprop [--eu-toggle-checked-track-bg=color-mix(in oklch, var(--eu-secondary) 40%, transparent)] - Track background when checked.
 * @cssprop [--eu-toggle-checked-handle-transform=translateX(100%)] - Handle transform when checked.
 * @cssprop [--eu-toggle-checked-border-color=var(--eu-accent)] - Border and handle color when checked.
 * @cssprop [--eu-toggle-handle-content=""] - Handle pseudo-element content.
 */
export class EtherToggle extends LitElement {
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
            <input type="checkbox" .checked=${this.checked} @change=${this._handleChange}/>
        `;
    }
}