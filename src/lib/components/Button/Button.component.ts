import { Component, attachStyle, css } from "../../easy-wc";

const buttonStyles = css`
button {
  padding: 10px 18px;
  border-radius: 8px;
  border: 2px solid var(--btn-border, transparent);
  background: var(--btn-bg);
  color: var(--btn-color);
  cursor: pointer;

  box-shadow: var(--btn-shadow, none);
  transition: all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

button:not(:disabled):hover {
  transform: scale(1.03);
  box-shadow: 0 0 20px var(--neon-border), 0 0 5px var(--neon-border);
}

button:not(:disabled):active {
  transform: scale(0.98);
  opacity: 0.9;
  box-shadow: none;
}

button,
:host {
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
}

:host {
  border: none;
  padding: 0;
}

:host([variant="primary"]),
:host(:not([variant])) {
  --btn-bg: var(--neon-pink);
  --btn-color: #ffffff;
  --btn-shadow: 0 0 15px rgba(255, 56, 100, 0.6);
}

:host([variant="outline"]) {
  --btn-bg: var(--dark-bg);
  --btn-color: var(--neon-blue);
  --btn-border: var(--neon-blue);
  --btn-shadow: none;
}

:host {
  display: inline-block;
  --neon-pink: #ff3864;
  --neon-blue: #00bfff;
  --dark-bg: #1e1e2d;
  --neon-border: #99ff00;
}

:host([hidden]) {
  display: none;
}
`;

@Component({
  selector: "in-button",
  custom: { extends: "button" },
  style: buttonStyles,
})
export class ButtonComponent extends HTMLButtonElement {
  constructor() {
    super();
    attachStyle(this);
  }
}