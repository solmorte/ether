import { EtherProgress } from "./EtherProgress.js";

if (!customElements.get('eu-progress')) {
    customElements.define('eu-progress', EtherProgress);
}

export { EtherProgress };