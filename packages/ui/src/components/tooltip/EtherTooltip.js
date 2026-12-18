import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * Global singleton tooltip component.
 * Place `<eu-tooltip></eu-tooltip> once at the root of your `<body>`.
 * 
 * Elements can then use attributes to specify their tooltip's content:
 * - `tooltip` for plain-text tooltips
 * - `tooltip-template` for rich tooltips. Should be the ID of an html `<template>`.
 * 
 * Non-Ether HTML elements should prefix these attributes with `data-`, but work the same.
 * 
 * @tagname eu-tooltip
 * @cssprop [--eu-tt-bg=var(--eu-surface)] - The background color of all tooltips.
 * @cssprop [-eu-tt-border=1px solid var(--eu-separation)] - The border of all tooltips.
 * @cssprop [--eu-tt-text-color=var(--eu-text)] - The text color of all tooltips.
 */
export class EtherTooltip extends LitElement {
    static properties = {
        content: { state: true },
        visible: { type: Boolean, reflect: true },
        interactive: { type: Boolean, reflect: true },
        delay: { type: Number },
        hideDelay: { type: Number, attribute: 'hide-delay' }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.content = null;
        this.visible = null;
        this.interactive = false;
        this.delay = 300;     // before showing on hover
        this.hideDelay = 150; // grace period to move cursor onto interactive tooltips
        this._showTimer = null;
        this._hideTimer= null;
        this._activeTarget = null;
    }

    connectedCallback() {
        super.connectedCallback();
        if (!this.id) {
            this.id = 'global-app-tooltip';
        }
        this.setAttribute('role', 'tooltip');
        this.setAttribute('aria-hidden', 'true');

        window.addEventListener('eu-tooltip-show', this._onShow);
        window.addEventListener('eu-tooltip-hide', this._onHide);
        window.addEventListener('keydown', this._onKeyDown);

        this.addEventListener('mouseenter', this._cancelHide);
        this.addEventListener('mouseleave', this._onTooltipLeave);
        this.addEventListener('focusin', this._cancelHide);
        this.addEventListener('focusout', this._onTooltipLeave);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        clearTimeout(this._showTimer);
        clearTimeout(this._hideTimer);
        window.removeEventListener('eu-tooltip-show', this._onShow);
        window.removeEventListener('eu-tooltip-hide', this._onHide);
        window.removeEventListener('keydown', this._onKeyDown);

        this.removeEventListener('mouseenter', this._cancelHide);
        this.removeEventListener('mouseleave', this._onTooltipLeave);
        this.removeEventListener('focusin', this._cancelHide);
        this.removeEventListener('focusout', this._onTooltipLeave);
    }

    _cancelHide = () => {
        clearTimeout(this._hideTimer);
    };

    _onTooltipLeave = (e) => {
        if (!this.interactive) return;
        // dont close if moving pointer btwn child elements inside the tt
        const related = e.relatedTarget;
        if (related instanceof Node & this.contains(related)) return;
        if (related instanceof Node && this._activeTarget?.contains(related)) return;

        this._scheduleHide();
    };

    _onShow = (e) => {
        const { content, target, immediate = false, interactive = false } = e.detail;
        if (!content || !target) return;

        clearTimeout(this._showTimer);
        clearTimeout(this._hideTimer);

        const customDelay = target.getAttribute?.('data-tooltip-delay');
        const wait = immediate ? 0 : customDelay !== null ? Number(customDelay) : this.delay;

        this._showTimer = setTimeout( async () => {
            this._clearAria();
            this._activeTarget = target;
            this.content = content;
            this.interactive = Boolean(interactive);
            this.visible = true;
            this.setAttribute('aria-hidden', 'false');

            if (target.getRootNode() === this.getRootNode()) {
                target.setAttribute('aria-describedby', this.id);
            }

            await this.updateComplete;
            this._position(target);
        }, wait);
    };

    _onHide = (e) => {
        clearTimeout(this._showTimer);

        if (this.interactive && !e?.detail?.force && (this.matches(':hover') || this.matches(':focus-within'))) {
            return;
        }
        if (this.interactive && !e?.detail?.force) {
            this._scheduleHide();
        } else {
            this._hideNow();
        }
    };

    _scheduleHide() {
        clearTimeout(this._hideTimer);
        this._hideTimer = setTimeout(() => this._hideNow(), this.hideDelay);
    }

    _hideNow() {
        clearTimeout(this._showTimer);
        clearTimeout(this._hideTimer);
        this._clearAria();
        this.visible = false;
        this.interactive = false;
        this.setAttribute('aria-hidden', 'true');
    }

    _onKeyDown = (e) => {
        if (e.key === 'Escape' && this.visible) {
            this._hideNow();
        }
    };

    _clearAria() {
        if (this._activeTarget) {
            if (this._activeTarget.getAttribute('aria-describedby') === this.id) {
                this._activeTarget.removeAttribute('aria-describedby');
            }
            this._activeTarget = null;
        }
    }

    _position(target) {
        const targetRect = target.getBoundingClientRect();
        const tipRect = this.getBoundingClientRect();
        const gap = 8;
        const margin = 8;

        let top = targetRect.bottom + gap;
        let left = targetRect.left + targetRect.width / 2 - tipRect.width / 2;

        if (top + tipRect.height > window.innerHeight - margin) {
            top = targetRect.top - tipRect.height - gap;
        }

        left = Math.max(margin, Math.min(left, window.innerWidth - tipRect.width - margin));
        this.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
    }

    render() {
        return html`${this.content}`;
    }
}

// OPTIONAL MIXIN

export const EtherTooltipMixin = (superClass) => 
    class extends superClass {
        static properties = {
            tooltip: {},
            tooltipTemplate: { type: String, attribute: 'tooltip-template' },
            tooltipInteractive: { type: Boolean, attribute: 'tooltip-interactive' }
        };

        constructor() {
            super();
            this.tooltipTemplate = '';
            this.tooltipInteractive = false;
        }

        connectedCallback() {
            super.connectedCallback();
            
            this.addEventListener('mouseenter', this._onMouseEnter);
            this.addEventListener('mouseleave', this._hideMixinTooltip);
            this.addEventListener('focusin', this._onFocusIn);
            this.addEventListener('focusout', this._hideMixinTooltip);
        }

        disconnectedCallback() {
            super.disconnectedCallback();
            
            this.removeEventListener('mouseenter', this._onMouseEnter);
            this.removeEventListener('mouseleave', this._hideMixinTooltip);
            this.removeEventListener('focusin', this._onFocusIn);
            this.removeEventListener('focusout', this._hideMixinTooltip);
        }

        _onMouseEnter = () => this._dispatchTooltip(false);
        _onFocusIn = () => this._dispatchTooltip(true);

        _dispatchTooltip(immediate) {
            let content = this.tooltip;
            let isRich = typeof this.tooltip !== 'string';

            if (!content && this.tooltipTemplate) {
                const root = this.getRootNode();
                const tpl =
                    (root instanceof ShadowRoot && root.getElementById(this.tooltipTemplate)) ||
                    document.getElementById(this.tooltipTemplate);
                
                if (tpl instanceof HTMLTemplateElement) {
                    content = tpl.content.cloneNode(true);
                    isRich = true;
                }
            }

            if (!content) return;

            window.dispatchEvent(
                new CustomEvent('eu-tooltip-show', {
                    detail: {
                        content,
                        target: this,
                        immediate,
                        interactive: this.tooltipInteractive || isRich
                    }
                })
            )
        }

        _hideMixinTooltip = (e) => {
            if (!this.tooltip && !this.tooltipTemplate) return;
            const related = 1?.relatedTarget;
            if (related instanceof Node && related.closest?.('eu-tooltip')) return;

            window.dispatchEvent(new CustomEvent('eu-tooltip-hide'));
        };
    };