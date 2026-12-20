import { LitElement, html } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';
import { EtherTooltipMixin } from '../tooltip/EtherTooltip.js';

/**
 * A display used to indicate progress in loading or completing a task.
 *
 * @tagname eu-progress
 * @slot label - Overrides `label` attribute if you want rich content there.
 * @cssprop [--eu-progress-indicator-color=var(--eu-accent)] - Progress fill color.
 * @cssprop [--eu-progress-track-color=var(--eu-separation)] - Progress track color.
 * @cssprop [--eu-progress-gap=var(--eu-space-2)] - Space between the label, indicator, and value text.
 * @cssprop [--eu-progress-height=var(--eu-space-2)] - Bar height.
 * @cssprop [--eu-progress-size=4rem] - Circle diameter.
 * @part label - The label slot.
 * @part indicator - The progress indicator.
 * @part fill - The filled portion of a bar indicator.
 * @part value - The percentage displayed inside a circle indicator.
 * @part textdisplay - The value, goal, and unit text.
 */
export class EtherProgress extends EtherTooltipMixin(LitElement) {
    static properties = {
        /**
         * Optional attribute to display a plaintext label.
         *
         * @type { string }
         */
        label: { type: String, reflect: true },
        /**
         * The visual type of progress indicator.
         * Default is `bar`.
         *
         * @type { 'bar' | 'circle' }
         */
        type: { type: String, reflect: true },
        /**
         * The maximum value.
         *
         * @type { number }
         */
        goal: {type: Number, reflect: true },
        /**
         * The unit for the `#/# U` display below the indicator.
         * Set this to exactly 'nodisplay' to remove this display.
         *
         * @type { string }
         */
        unit: { type: String, reflect: true },
        /**
         * The current (or preset) value of the progress indicator.
         *
         * @type { number }
         */
        value: { type: Number, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.label = '';
        this.type = 'bar';
        this.value = 0;
        this.goal = 100;
        this.unit = '%';
    }

    get _maxValue() {
        const goal = Number(this.goal);
        return Number.isFinite(goal) && goal > 0 ? goal : 100;
    }

    get _currentValue() {
        const value = Number(this.value);
        if (!Number.isFinite(value)) return 0;
        return Math.min(this._maxValue, Math.max(0, value));
    }

    get _percentage() {
        return (this._currentValue / this._maxValue) * 100;
    }

    render() {
        const displayValue = `${this._currentValue} / ${this._maxValue} ${this.unit}`;
        return html`
            <slot name="label" part="label">${this.label}</slot>
            <div
                class="indicator"
                part="indicator"
                style="--_percentage: ${this._percentage}%"
                role="progressbar"
                aria-label=${this.label || 'Progress'}
                aria-valuemin="0"
                aria-valuemax=${this._maxValue}
                aria-valuenow=${this._currentValue}
            >
                <div class="fill" part="fill" aria-hidden="true"></div>
                <span class="value" part="value" aria-hidden="true">${Math.round(this._percentage)}%</span>
            </div>
            <span part="textdisplay" ?hidden=${this.unit === 'nodisplay'}>${displayValue}</span>
        `;
    }
}