import type { ElementMeta } from "../decorator";

type DecoratedElement = HTMLElement & {
  elementMeta?: ElementMeta;
};

export function attachShadow(
  context: DecoratedElement,
  options: ShadowRootInit = { mode: "open" }
): ShadowRoot {
  const shadowRoot = context.attachShadow(options);

  const { 
    style: styles = "", 
    template: markup = "" 
  } = context.elementMeta ?? {};

  const template = document.createElement("template");
  template.innerHTML = `<style>${styles}</style>${markup}`;

  shadowRoot.appendChild(template.content.cloneNode(true));

  return shadowRoot;
}