import { LitElement, html, css, choose } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An element used to display several different types of text-based input.
 * 
 * @tagname eu-input
 * @cssprop [--eu-input-border=var(--eu-input-border-thickness) var(--eu-input-border-style) var(--eu-input-border-color)] - Input wrapper border shorthand.
 * @cssprop [--eu-input-border-thickness=1px] - Input border width.
 * @cssprop [--eu-input-border-style=solid] - Input border style.
 * @cssprop [--eu-input-border-color=var(--eu-separation)] - Input border color.
 * @cssprop [--eu-input-border-hover=var(--eu-separation)] - Input border color on hover.
 * @cssprop [--eu-input-focus=var(--eu-accent)] - Input border color while focused.
 * @cssprop [--eu-input-radius=var(--eu-radius-sm)] - Input wrapper corner radius.
 * @cssprop [--eu-input-height=var(--eu-size-md)] - Component height.
 * @cssprop [--eu-input-align=left] - Internal text alignment.
 * @cssprop [--eu-input-padding=0 var(--eu-space-4)] - Padding of the internal input element.
 * @cssprop [--eu-input-display=block] - Display mode of the custom element.
 * @cssprop [--eu-input-bg=transparent] - Input wrapper background color.
 * @cssprop [--eu-input-transition=border-color var(--eu-transition) ease] - Input wrapper transition.
 * @cssprop [--eu-input-wrapper-display=flex] - Input wrapper display mode.
 * @cssprop [--eu-input-wrapper-height=100%] - Input wrapper height.
 * @cssprop [--eu-input-field-bg=none] - Native input background.
 * @cssprop [--eu-input-field-border=none] - Native input border.
 * @cssprop [--eu-input-field-outline=none] - Native input outline.
 * @cssprop [--eu-input-field-width=100%] - Native input width.
 * @cssprop [--eu-input-slotted-button-flex=0] - Flex value for a slotted button.
 * @cssprop [--eu-input-subtle-bg=transparent] - Wrapper background in subtle mode.
 * @cssprop [--eu-input-subtle-border-color=transparent] - Wrapper border color in subtle mode.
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
                    <input type="text" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'password':
                inp = html`
                    <input type="password" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'email':
                inp = html`
                    <input type="email" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'number':
                inp = html`
                    <input type="number" value=${this.value} step=${this.step} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'tel':
                inp = html`
                    <input type="tel" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
                `;
                break;
            case 'search':
                inp = html`
                    <input type="search" .value=${this.value} @input=${this._onInput} @focusout=${this._onBlur} placeholder=${this.placeholder} ?disabled=${this.disabled}>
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