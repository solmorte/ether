import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An element used to increment/decrement a value within a range or set.
 * 
 * @tagname eu-stepper
 * @fires {CustomEvent} eu-change - Fired when the stepper's value changes.
 * @cssprop [--eu-stepper-width=fit-content] - Width of the custom element.
 * @cssprop [--eu-stepper-gap=var(--eu-space-2)] - Spacing between the controls.
 * @cssprop [--eu-stepper-btn-size=var(--eu-size-sm)] - Height of the increment and decrement buttons.
 * @cssprop [--eu-stepper-display=flex] - Display mode of the custom element.
 * @cssprop [--eu-stepper-align-items=center] - Cross-axis alignment of the controls.
 * @cssprop [--eu-stepper-input-flex=1 1 auto] - Flex value of the input.
 * @cssprop [--eu-stepper-input-min-width=1em] - Minimum input width.
 * @cssprop [--eu-stepper-input-align=center] - Text alignment of the input.
 * @cssprop [--eu-stepper-button-flex=0 0 auto] - Flex value of the increment and decrement buttons.
 * @cssprop [--eu-stepper-button-aspect-ratio=1/1] - Button aspect ratio.
 * @cssprop [--eu-stepper-button-padding=0] - Button padding.
 */
export class EtherStepper extends LitElement {
    static properties = {
        /**
         * The formula for what values are generated for the stepper.
         * Supports `min:max` format for a range (with `-Infinity` and `Infinity` being valid) or a comma-separated list (e.g., `val1,val2,val3`).
         * No specified set will default to `-Infinity:Infinity`.
         * List sets with colons are safe.
         * @type { string }
         */
        set: { type: String },
        /**
         * The current or preset value of the stepper.
         * Defaults to 0 or the first value in the set if not specified or if the specified value is not in range.
         * @type { string }
         */
        value: { type: String, reflect: true },
        /**
         * Optional increment size for ranges.
         * @type { number }
         */
        step: { type: Number, reflect: true },
        /**
         * Whether attempting to step past the start or end of a range wraps around to the opposite end.
         * Only applies to lists and finite ranges.
         * @type { boolean }
         */
        wrap: { type: Boolean, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.value = '0';
        this.set = '-Infinity:Infinity';
        this.step = 1;
        this.wrap = false;
    }

    _parseSet() {
        const raw = (this.set || '-Infinity:Infinity').trim();

        // case if is range
        if (raw.includes(':') && !raw.includes(',')) {
            const [minStr, maxStr] = raw.split(':');
            const min = Number(minStr);
            const max = Number(maxStr);

            if (!Number.isNaN(min) && !Number.isNaN(max) && min <= max) {
                return { type: 'range', min: min, max: max };
            }
        }

        // case if is list
        const items = raw.split(',').map(item => item.trim()).filter(Boolean);
        return { type: 'list', items: items};
    }

    _step(dir) {
        const parsed = this._parsed || this._parseSet();

        if (parsed.type === 'range') {
            const current = Number(this.value);
            // if current val NaN snap to min or 0 if infinite
            if (Number.isNaN(current)) {
                this._commitUpdate(String(Number.isFinite(parsed.min) ? parsed.min : 0));
                return;
            }

            let next = current + (dir * this.step);

            // wrap only if enabled and both bounds are finite
            if (this.wrap && Number.isFinite(parsed.min) && Number.isFinite(parsed.max)) {
                if (next > parsed.max) next = parsed.min;
                else if (next < parsed.min) next = parsed.max;
            }

            if (next >= parsed.min && next <= parsed.max) {
                this._commitUpdate(String(next));
            }
        }
        else if (parsed.type === 'list' && parsed.items.length > 0) {
            const currentIndex = parsed.items.indexOf(this.value);

            // if current value not in list snap to first
            if (currentIndex === -1) {
                this._commitUpdate(parsed.items[0]);
                return;
            }

            const len = parsed.items.length;
            const nextIndex = this.wrap
                ? (currentIndex + dir + len) % len
                : currentIndex + dir;

            if (nextIndex >= 0 && nextIndex < parsed.items.length) {
                this._commitUpdate(parsed.items[nextIndex]);
            }
        }
    }

    _commitUpdate(newVal) {
        if (newVal != this.value) {
            this.value = newVal;
            this.dispatchEvent(new CustomEvent('eu-change', { bubbles: true, composed: true }));
        }
    }

    willUpdate(changedProperties) {
        if (changedProperties.has('set')) {
            this._parsed = this._parseSet();
        }
        if (changedProperties.has('set') || changedProperties.has('value')) {
            this.value = this._validateValue(this.value);
        }
    }

    _decrementValue() {
        this._step(-1);
    }

    _incrementValue() {
        this._step(1);
    }

    _validateValue(val) {
        if (this._parsed.type === 'range') {
            const str = String(val ?? '').trim();
            const num = str === '' ? NaN : Number(str);
            if (Number.isNaN(num)) {
                return String(Number.isFinite(this._parsed.min) ? this._parsed.min : 0);
            }
            const clamped = Math.min(Math.max(num, this._parsed.min), this._parsed.max);
            return String(clamped);
        }
        else if (this._parsed.type === 'list') {
            const str = String(val ?? '').trim()
            return this._parsed.items.includes(str) ? str : (this._parsed.items[0] ?? '');
        }
    }

    _handleBlur(e) {
        const validated = this._validateValue(e.target.value);
        this._commitUpdate(validated);
        e.target.value = validated;
    }

    _handleKeydown(e) {
        if (e.key == 'Enter') {
            // triggers _handleBlur :)
            e.target.blur();
        }
    }

    render() {
        const parsed = this._parsed || this._parseSet();
        let disableDecrement = false;
        let disableIncrement = false;

        if (!this.wrap) {
            if (parsed.type === 'range') {
                const current = Number(this.value);
                disableDecrement = current <= parsed.min;
                disableIncrement = current >= parsed.max;
            } else if (parsed.type === 'list') {
                const idx = parsed.items.indexOf(this.value);
                disableDecrement = idx <= 0;
                disableIncrement = idx === -1 || idx >= parsed.items.length - 1;
            }
        }

        return html`
            <eu-button ?disabled=${disableDecrement} type="subtle" aria-label="Decrement" @click=${this._decrementValue}><eu-icon>chevron-left</eu-icon></eu-button>
            <eu-input aria-live="polite" aria-atomic="true" subtle .value=${this.value} @focusout=${this._handleBlur} @keydown=${this._handleKeydown} autocomplete="none"></eu-input>
            <eu-button ?disabled=${disableIncrement} type="subtle" aria-label="Increment" @click=${this._incrementValue}><eu-icon>chevron-right</eu-icon></eu-button>
        `;
    }
}