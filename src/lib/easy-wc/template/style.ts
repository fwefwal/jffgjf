function closestRoot(baseElement: Element): HTMLElement | ShadowRoot {
  const root = baseElement.getRootNode();

  if (root instanceof ShadowRoot) { 
    return root;
  }

  return document.head;
}

export function attachStyle(context: any): void {
  const meta = context.elementMeta as
    | { selector?: string; style?: string }
    | undefined;

  if (!meta?.selector || !meta.style) {
    return;
  }
  
  const styleId = `${meta.selector}-component-style`;
  const root = closestRoot(context);

  if (root.querySelector(`#${styleId}`)) {
    return;
  }

  const styleElement = document.createElement("style");
  styleElement.id = styleId;
  styleElement.innerText = meta.style;

  root.appendChild(styleElement);
}