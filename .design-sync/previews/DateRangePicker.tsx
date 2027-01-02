import * as React from 'react';
import * as S from "@ds-stories/src/stories/date-range-picker.stories";

import { LaunchkitPreviewProvider } from '@launchkit/design-system';

// A preview runs neither the `play` of a story nor its `locale` parameter.
// The component keeps its open state to itself, so these two stand in for them:
// one clicks the trigger once it is mounted, the other sets the language.
function opened(Story: any) {
  return function OpenedStory() {
    const box = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
      const trigger = box.current?.querySelector('button');
      if (trigger && trigger.getAttribute('aria-expanded') !== 'true') {
        trigger.focus();
        trigger.click();
      }
    }, []);
    return <div ref={box}><Story /></div>;
  };
}
function inPortuguese(Story: any) {
  return () => <LaunchkitPreviewProvider locale="pt-BR"><Story /></LaunchkitPreviewProvider>;
}

function compose(S: any, key: string) {
  const meta: any = S.default ?? {};
  const st: any = S[key];
  const args: any = { ...(meta.args ?? {}), ...(st && st.args ? st.args : {}) };
  // Storybook resolves argTypes.mapping (control value -> real arg) before
  // rendering; mirror that so mapped args don't render raw.
  const at: any = { ...(meta.argTypes ?? {}), ...(st && st.argTypes ? st.argTypes : {}) };
  for (const k of Object.keys(args)) {
    const m = at[k] && at[k].mapping;
    if (m && typeof m === 'object' && args[k] in m) args[k] = m[args[k]];
  }
  const title: string = typeof meta.title === 'string' ? meta.title : '';
  const ctx: any = {
    args, name: key, title, kind: title, id: '', componentId: '',
    globals: {}, viewMode: 'story',
    parameters: (st && st.parameters) ?? meta.parameters ?? {},
  };
  let render: (() => any) | null = null;
  if (st && typeof st.render === 'function') render = () => st.render(args, ctx);
  else if (typeof st === 'function') render = () => st(args, ctx);
  else if (typeof meta.render === 'function') render = () => meta.render(args, ctx);
  else {
    const C = (st && st.component) || meta.component;
    if (C) render = () => React.createElement(C, args);
  }
  if (!render) return () => null;
  // [].concat: a single function is legal CSF decorator shorthand. A
  // decorator returning undefined (stubbed addon) falls through to the inner
  // render — otherwise one unrecognized addon blanks the cell silently.
  const decorators: any[] = ([] as any[]).concat((st && st.decorators) ?? []).concat(meta.decorators ?? []);
  return decorators.reduce((inner: any, dec: any) => () => {
    const out = dec(inner, ctx);
    return out === undefined ? inner() : out;
  }, render);
}

export const Open = /* Aberto */ opened(compose(S, "Open"));
export const Default = /* Padrão */ compose(S, "Default");
export const Empty = /* Vazio */ compose(S, "Empty");
export const Variants = /* Variantes */ compose(S, "Variants");
export const Sizes = /* Tamanhos */ compose(S, "Sizes");
export const RangeTooWide = /* Período acima do limite */ opened(compose(S, "RangeTooWide"));
export const Portuguese = /* Em português */ opened(inPortuguese(compose(S, "Portuguese")));
