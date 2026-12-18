import { EtherTooltip } from "./EtherTooltip.js";

if (!customElements.get('eu-tooltip')) {
    customElements.define('eu-tooltip', EtherTooltip);
}

export { EtherTooltip };