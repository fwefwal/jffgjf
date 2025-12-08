import type { ElementMeta } from "../decorator";

type DecoratedElement = HTMLElement & {
  elementMeta?: ElementMeta;
};


function tagged(template: TemplateStringsArray, ...rest: unknown[]): string {
  let result = "";

  template.forEach((chunk, index) => {
    const value = index < rest.length ? String(rest[index]) : "";
    result += chunk + value;
  });

  return result;
}

export const html = tagged;
export const css = tagged;


export function attachTemplate(context: DecoratedElement): void {
  const meta = context.elementMeta;

  if (!meta || !meta.template) {
    return;
  }

  const template = document.createElement("template");
  template.innerHTML = meta.template;

  context.appendChild(template.content.cloneNode(true));
}
