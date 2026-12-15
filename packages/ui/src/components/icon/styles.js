import { css } from 'lit';

export const styles = css`
    :host {
        color: var(--eu-icon-color, var(--eu-host-color, var(--eu-text, inherit)));
        font-size: var(--eu-icon-size, inherit);
    }
`;