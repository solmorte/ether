import { LitElement, html, css, choose } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';
import { EtherTooltipMixin } from '../tooltip/EtherTooltip.js';

/**
 * An element used to display several different types of text-based input.
 * 
 * @tagname eu-input
 * @cssprop [--eu-input-bg] - Input background color.
 * @cssprop [--eu-input-color] - Input text color.
 * @cssprop [--eu-input-border-color] - Input border color.
 * @cssprop [--eu-input-padding] - Input padding.
 * @cssprop [--eu-input-margin] - Input margin.
 * @cssprop [--eu-input-font-size] - Input text size.
 * @cssprop [--eu-input-height] - Input component height.
 * @csspart wrapper - The input and slotted content container.
 * @csspart control - The native input element.
 * @csspart error - Invalid input type message.
 */
export class EtherInput extends EtherTooltipMixin(LitElement) {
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
        step: { type: Number, reflect: true },
        /**
         * Autocomplete setting, functions the same as HTML's `autocomplete` attribute, mirrors to internal input element.
         * @type { string }
         */
        autocomplete: { type: String },
        /**
         * Placeholder string, functions the same as HTML's `placeholder` attribute, mirrors to internal input element.
         * @type { string }
         */
        placeholder: { type: String, reflect: true },
        /**
         * Whether the input is disabled.
         * @type { boolean }
         */
        disabled : { type: Boolean }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.type = 'text';
        this.value = '';
        this.step = 1;
        this.autocomplete = 'off';
        this.placeholder = '';
        this.disabled = false;
    }
        
    _onInput(e) {
        this.value = e.target.value;
    }

    _onBlur() {
        this.dispatchEvent(new FocusEvent('blur', { bubbles: false, composed: false }));
    }

    render() {
        let inp;
        switch (this.type) {
            case 'text':
                inp = html`
                    <input part="control" type="text" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'password':
                inp = html`
                    <input part="control" type="password" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'email':
                inp = html`
                    <input part="control" type="email" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'number':
                inp = html`
                    <input part="control" type="number" value=${this.value} step=${this.step} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'tel':
                inp = html`
                    <input part="control" type="tel" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'search':
                inp = html`
                    <input part="control" type="search" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            default:
                inp = html`
                    <span part="error">Invalid input type.</span>
                `;
                break;
        }

        return html`
            <div part="wrapper" class="wrapper">
                ${inp}
                <slot></slot>
            </div>
        `;
    }
}