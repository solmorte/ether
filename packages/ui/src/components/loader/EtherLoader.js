import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An animated loading indicator.
 * 
 * @tagname eu-loader
 * @cssprop [--eu-loader-position=relative] - Positioning mode of the loader.
 * @cssprop [--eu-loader-height=1em] - Loader height.
 * @cssprop [--eu-loader-width=1em] - Loader width.
 * @cssprop [--eu-loader-color=currentColor] - Loader color.
 * @cssprop [--eu-loader-rotation=rotate 2s linear infinite] - SVG rotation animation.
 * @cssprop [--eu-loader-svg-height=100%] - SVG height.
 * @cssprop [--eu-loader-svg-width=100%] - SVG width.
 * @cssprop [--eu-loader-transform-origin=center center] - SVG transform origin.
 * @cssprop [--eu-loader-svg-color=currentColor] - SVG color.
 * @cssprop [--eu-loader-stroke-dasharray=1, 200] - Spinner stroke dash pattern.
 * @cssprop [--eu-loader-stroke-dashoffset=0] - Spinner stroke dash offset.
 * @cssprop [--eu-loader-dash-animation=dash 1.5s ease-in-out infinite] - Spinner dash animation.
 * @cssprop [--eu-loader-stroke-linecap=round] - Spinner stroke line cap.
 * @cssprop [--eu-loader-stroke=currentColor] - Spinner stroke color.
 * @cssprop [--eu-loader-stroke-width=8] - Spinner stroke width.
 * @cssprop [--eu-loader-stroke-miterlimit=10] - Spinner stroke miter limit.
 * @cssprop [--eu-loader-rotation-angle=360deg] - Spinner rotation angle.
 * @cssprop [--eu-loader-dash-start-array=1, 200] - Stroke dash pattern at animation start.
 * @cssprop [--eu-loader-dash-start-offset=0] - Stroke dash offset at animation start.
 * @cssprop [--eu-loader-dash-middle-array=89, 200] - Stroke dash pattern at animation midpoint.
 * @cssprop [--eu-loader-dash-middle-offset=-35px] - Stroke dash offset at animation midpoint.
 * @cssprop [--eu-loader-dash-end-array=89, 200] - Stroke dash pattern at animation end.
 * @cssprop [--eu-loader-dash-end-offset=-124px] - Stroke dash offset at animation end.
 */
export class EtherLoader extends LitElement {
    static properties = {
        
    };

    static styles = [base, styles];

    constructor() {
        super();
    }

    render() {
        return html`
            <svg viewBox="25 25 50 50">
                <circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="8" stroke-miterlimit="10"/>
            </svg>
        `;
    }
}