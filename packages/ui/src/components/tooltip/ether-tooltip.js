import { EtherTooltip, EtherTooltipMixin } from "./EtherTooltip.js";

if (!customElements.get('eu-tooltip')) {
    customElements.define('eu-tooltip', EtherTooltip);
}

// GLOBAL DELEGATION TO REGULAR ELEMENTS

if (!window.__etherTooltipInitialized) {
    window.__etherTooltipInitialized = true;
    
    let activeTrigger = null;

    const handleGlobalShow = (e) => {
        const trigger = e.composedPath().find(
            (el) =>
                el instanceof HTMLElement &&
                (el.hasAttribute('data-tooltip') || el.hasAttribute('data-tooltip-template'))
        );

        if (!trigger || trigger === activeTrigger) return;
        activeTrigger = trigger;

        let content = null;
        let isRich = false;
        const templateId = trigger.getAttribute('data-tooltip-template');

        if (templateId) {
            const root = trigger.getRootNode();
            const tpl = 
                (root instanceof ShadowRoot && root.getElementById(templateId)) ||
                document.getElementById(templateId);

            if (tpl instanceof HTMLTemplateElement) {
                content = tpl.content.cloneNode(true);
                isRich = true;
            }
        } else {
            content = trigger.getAttribute('data-tooltip');
        }

        const interactive = 
            trigger.hasAttribute('data-tooltip-interactive') ||
            (isRich && trigger.getAttribute('data-tooltip-interactive') !== 'false');
        
            if (content) {
                window.dispatchEvent(
                    new CustomEvent('eu-tooltip-show', {
                        detail: {
                            content,
                            target: trigger,
                            immediate: e.type === 'focusin',
                            interactive
                        }
                    })
                )
            }
    };

    const handleGlobalHide = (e) => {
        if (!activeTrigger) return;
        const related = e.relatedTarget;
        if (related instanceof Node && activeTrigger.contains(related)) return;

        activeTrigger = null;
        window.dispatchEvent(new CustomEvent('tooltip-hide'));
    };

    document.addEventListener('mouseover', handleGlobalShow);
    document.addEventListener('mouseout', handleGlobalHide);
    document.addEventListener('focusin', handleGlobalShow);
    document.addEventListener('focusout', handleGlobalHide);
}



export { EtherTooltip, EtherTooltipMixin };