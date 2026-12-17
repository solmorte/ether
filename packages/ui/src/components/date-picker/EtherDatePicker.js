import { LitElement, html, css, choose } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A floating date picker anchored to an input.
 * 
 * @tagname eu-date-picker
 * @slot - Label on the picker.
 * @cssprop [--eu-dapi-bg] - Popup background color.
 * @cssprop [--eu-dapi-color] - Component text color.
 * @cssprop [--eu-dapi-padding] - Popup padding.
 * @cssprop [--eu-dapi-margin] - Component margin.
 * @cssprop [--eu-dapi-font-size] - Component text size.
 * @csspart trigger - The trigger container.
 * @csspart popup - The calendar popup.
 * @csspart header - The popup header.
 * @csspart content - The popup content.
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
            <div part="trigger" class="input-wrapper">
                ${input}
            </div>
            <section part="popup">
                <header part="header">
                    <eu-stepper set="Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec" value="Dec" wrap></eu-stepper>
                    <eu-stepper set="-Infinity:Infinity" value="2026"></eu-stepper>
                </header>
                <main part="content">
                    
                </main>
            </section>
        `;
    }
}