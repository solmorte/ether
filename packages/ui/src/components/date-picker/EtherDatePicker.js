import { LitElement, html, css, choose } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A floating date picker anchored to an input.
 * 
 * @tagname eu-date-picker
 * @slot - Label on the picker.
 * @cssprop [--eu-dapi-display=flex] - Display mode of the custom element.
 * @cssprop [--eu-dapi-white-space=nowrap] - White-space behavior of the trigger.
 * @cssprop [--eu-dapi-position=relative] - Positioning mode of the custom element.
 * @cssprop [--eu-dapi-height=fit-content] - Height of the custom element.
 * @cssprop [--eu-dapi-width=fit-content] - Width of the custom element.
 * @cssprop [--eu-dapi-border=var(--eu-separation)] - Popup border color.
 * @cssprop [--eu-dapi-popup-position=absolute] - Popup positioning mode.
 * @cssprop [--eu-dapi-popup-top=100%] - Popup top offset.
 * @cssprop [--eu-dapi-popup-left=0] - Popup left offset.
 * @cssprop [--eu-dapi-popup-z-index=auto] - Popup stacking order.
 * @cssprop [--eu-dapi-popup-border=1px solid var(--eu-dapi-border)] - Popup border.
 * @cssprop [--eu-dapi-popup-radius=var(--eu-radius-sm)] - Popup corner radius.
 * @cssprop [--eu-dapi-popup-padding=var(--eu-space-4)] - Popup padding.
 * @cssprop [--eu-dapi-popup-bg=var(--eu-surface)] - Popup background color.
 * @cssprop [--eu-dapi-popup-shadow=var(--eu-shadow-sm)] - Popup shadow.
 */
export class EtherDatePicker extends LitElement {
    static properties = {
        label: { type: String, reflect: true },
        type: { type: String }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.label = '';
        this.type = 'button';
    }

    render() {
        let input;
        switch (this.type) {
            case 'button':
                input = html`<eu-button type="secondary">${this.label}</eu-button>`;
                break;
            case 'input':
                input = html`<span>fih</span>`;
                break;
            default:
                input = html`<span>idle</span>`;
        }

        return html`
            <div class="input-wrapper">
                ${input}
            </div>
            <section>
                <header>
                    <eu-stepper set="Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec" value="Dec" wrap></eu-stepper>
                    <eu-stepper set="-Infinity:Infinity" value="2026"></eu-stepper>
                </header>
                <main>
                    
                </main>
            </section>
        `;
    }
}