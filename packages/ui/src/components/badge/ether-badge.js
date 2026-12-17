import { EtherButton } from "./EtherBadge.js";

if (!customElements.get('eu-badge')) {
    customElements.define('eu-badge', EtherButton);
}

export { EtherButton };