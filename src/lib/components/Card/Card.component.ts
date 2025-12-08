import { Component, attachShadow, html, css } from "../../easy-wc";

const cardTemplate = html`
  <div class="card">
    <slot></slot>
  </div>
`;

const cardStyles = css`
.card {
  padding: 16px;
  border-radius: 12px;
  border: none;
  transition: all 0.3s ease-in-out;

  background: linear-gradient(135deg, #1f2a40, #0a111f);
  color: #e6e9f0;

  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(0, 0, 0, 0.1);

  transform: translateY(0);
}

.card:hover {
  transform: translateY(-4px); 

  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.35), 0 4px 8px rgba(0, 0, 0, 0.2);

  outline: 2px solid #5a9fff; 
  outline-offset: 4px;
}

:host {
  display: block;
}
`;

@Component({
  selector: "in-card",
  template: cardTemplate,
  style: cardStyles,
})
export class CardComponent extends HTMLElement {
  constructor() {
    super();
    attachShadow(this);
  }
}
