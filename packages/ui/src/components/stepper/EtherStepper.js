import { LitElement, html, css, choose } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An element used to increment/decrement a value within a range or set.
 * 
 * @tagname eu-stepper
 */
export class EtherStepper extends LitElement {
    static properties = {
        
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.default = '0';
    }

    _decrementValue() {

    }

    _incrementValue() {
        
    }

    render() {
        return html`
            <eu-button type="subtle" aria-label="Decrement" @click=${this._decrementValue}><eu-icon>chevron-left</eu-icon></eu-button>
            <eu-input aria-live="polite" aria-atomic="true" subtle value=${this.default}></eu-input>
            <eu-button type="subtle" aria-label="Increment" @click=${this._incrementValue}><eu-icon>chevron-right</eu-icon></eu-button>
        `;
    }
}