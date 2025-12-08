export interface ElementMeta {
  custom?: ElementDefinitionOptions;
  selector?: string;
  style?: string;
  template?: string;
}

export function Component(meta: ElementMeta) {
  return (target: CustomElementConstructor) => {
    (target.prototype as any).elementMeta = {
      selector: meta.selector,
      custom: meta.custom,
      style: meta.style ?? "",
      template: meta.template ?? "",
    };
    if (meta.selector) {
      customElements.define(meta.selector, target, meta.custom);
    }

    return target;
  };
}