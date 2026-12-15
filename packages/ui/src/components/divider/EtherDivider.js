import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A visual separator line used to divide content horizontally or vertically.
 * 
 * @tagname eu-divider
 * @slot - Optional text displayed in the center of the divider.
 * 
 * @cssprop [--eu-dv-line-color=var(--eu-separation)] - Color of the divider line.
 * @cssprop [--eu-dv-line-thickness=1px] - Thickness of the divider line.
 * @cssprop [--eu-dv-text-color=var(--eu-text-muted)] - Color of the optional label text.
 * @cssprop [--eu-dv-text-size=var(--eu-text-md)] - Font size of the optional label text.
 * @cssprop [--eu-dv-length=80%] - Width (horizontal) or height (vertical) of the divider wrapper.
 * @cssprop [--eu-dv-margin=var(--eu-space-5)] - Outer spacing perpendicular to the divider line.
 * @cssprop [--eu-dv-display=flex] - Display mode of the custom element.
 * @cssprop [--eu-dv-width=100%] - Horizontal component width.
 * @cssprop [--eu-dv-height=auto] - Component height.
 * @cssprop [--eu-dv-align-items=center] - Cross-axis alignment of the wrapper.
 * @cssprop [--eu-dv-justify-content=center] - Main-axis alignment of the wrapper.
 * @cssprop [--eu-dv-vertical-width=fit-content] - Width in vertical orientation.
 * @cssprop [--eu-dv-vertical-height=100%] - Height in vertical orientation.
 * @cssprop [--eu-dv-wrapper-display=flex] - Wrapper display mode.
 * @cssprop [--eu-dv-wrapper-align-items=center] - Wrapper cross-axis alignment.
 * @cssprop [--eu-dv-wrapper-justify-content=center] - Wrapper main-axis alignment.
 * @cssprop [--eu-dv-line-border=none] - Default line border.
 * @cssprop [--eu-dv-line-width=100%] - Horizontal line width.
 * @cssprop [--eu-dv-line-height=var(--eu-dv-line-thickness)] - Horizontal line height.
 * @cssprop [--eu-dv-line-bg=var(--eu-dv-line-color)] - Horizontal line background.
 * @cssprop [--eu-dv-vertical-length=var(--eu-dv-length)] - Wrapper height in vertical orientation.
 * @cssprop [--eu-dv-vertical-flex-direction=column] - Flex direction in vertical orientation.
 * @cssprop [--eu-dv-vertical-label-padding=var(--eu-space-4) 0] - Padding around a vertical divider label.
 * @cssprop [--eu-dv-line-margin=var(--eu-dv-margin) 0] - Horizontal line margin.
 * @cssprop [--eu-dv-vertical-line-width=var(--eu-dv-line-thickness)] - Vertical line width.
 * @cssprop [--eu-dv-vertical-line-height=100%] - Vertical line height.
 * @cssprop [--eu-dv-vertical-line-margin=0 var(--eu-dv-margin)] - Vertical line margin.
 * @cssprop [--eu-dv-dashed-border=var(--eu-dv-line-thickness) dashed var(--eu-dv-line-color)] - Horizontal dashed line border.
 * @cssprop [--eu-dv-vertical-dashed-border=var(--eu-dv-line-thickness) dashed var(--eu-dv-line-color)] - Vertical dashed line border.
 * @cssprop [--eu-dv-vertical-dashed-border-top=none] - Top border reset for vertical dashed lines.
 * @cssprop [--eu-dv-dashed-bg=none] - Background for dashed lines.
 * @cssprop [--eu-dv-label-padding=0 var(--eu-space-4)] - Label padding.
 * @cssprop [--eu-dv-label-white-space=nowrap] - Label white-space behavior.
 */
export class EtherDivider extends LitElement {
    static properties = {
        /**
         * Direction of the divider line.
         * @type {'horizontal' | 'vertical'}
         */
        orientation: { type: String },
        /**
         * Renders the divider as a dashed line instead of solid.
         * @type { boolean }
         */
        dashed: { type: Boolean },
        /** @internal */
        _hasLabel: { state: true}
    }

    static styles = [base, styles];

    constructor() {
        super();
        this.orientation = 'horizontal';
        this.size = '80%';
        this.dashed = false;
        this._hasLabel = false;
    }

    _onSlotChange(e) {
        const nodes = e.target.assignedNodes({ flatten: true });
        this._hasLabel = nodes.some((n) => n.textContent.trim().length > 0 || n.nodeType === Node.ELEMENT_NODE);
    }

    render() {
        const classes = [
            this.dashed ? 'dashed' : '',
            this.orientation === 'vertical' ? 'vertical' : ''
        ].filter(Boolean).join(' ');

        return html`
            <div class="wrapper ${this.orientation}">
                <hr part="base" class="${classes}">
                <span class="label" ?hidden=${!this._hasLabel}>
                    <slot @slotchange=${this._onSlotChange}></slot>
                </span>
                <hr part="base" class="${classes}" ?hidden=${!this._hasLabel}>
            </div>
        `;
    }
}