import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An animated loading indicator.
 * 
 * @tagname eu-loader
 * @cssprop [--eu-loader-height=1em] - Loader height.
 * @cssprop [--eu-loader-width=1em] - Loader width.
 * @cssprop [--eu-loader-color=currentColor] - Loader color.
 * @cssprop [--eu-loader-margin=0] - Loader margin.
 * @csspart spinner - The spinner SVG.
 * @csspart path - The animated spinner stroke.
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
            <svg part="spinner" viewBox="25 25 50 50">
                <circle part="path" class="path" cx="50" cy="50" r="20" fill="none" stroke-width="8" stroke-miterlimit="10"/>
            </svg>
        `;
    }
}