import { LitElement, html, css, choose } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An element used to display several different types of text-based input.
 * 
 * @tagname eu-input
 */
export class EtherInput extends LitElement {
    static properties = {
        /**
         * The type of input (text, number, etc.)
         * @type { 'text' | 'password' | 'email' | 'number' | 'telephone' | 'search' }
         */
        type: { type: String, reflect: true },
        /**
         * Get rid of the default state's border, background etc.
         * @type { boolean }
         */
        subtle: { type: Boolean, reflect: true },
        /**
         * The internal input's value.
         * @type { String }
         */
        value: { type: String, reflect: true },
        /**
         * Increment size on number input.
         * @type { Number }
         */
        step: { type: Number, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.type = 'text';
        this.value = '';
        this.step = 1;
    }

    render() {
        let inp;
        switch (this.type) {
            case 'text':
                inp = html`
                    <input type="text" value=${this.value}>
                `;
                break;
            case 'password':
                inp = html`
                    <input type="password" value=${this.value}>
                `;
                break;
            case 'email':
                inp = html`
                    <input type="email" value=${this.value}>
                `;
                break;
            case 'number':
                inp = html`
                    <input type="number" value=${this.value} step=${this.step}>
                `;
                break;
            case 'tel':
                inp = html`
                    <input type="tel" value=${this.value}>
                `;
                break;
            case 'search':
                inp = html`
                    <input type="search" value=${this.value}>
                `;
                break;
            default:
                inp = html`
                    <span>Invalid input type.</span>
                `;
                break;
        }
        
        return html`
            <div class="wrapper">
                ${inp}
                <slot></slot>
            </div>
        `;
    }
}