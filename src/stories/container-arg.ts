/**
 * The props table row for `container`, a prop of the content part of a layer
 * (`PopoverContent`, `SelectContent`, `SheetContent`, `TooltipContent`) and
 * not of the root the page documents. Typed as a plain object so the row can
 * be spread into `argTypes`, which otherwise only takes the props of the root.
 */
export function containerArg(part: string, extra = ''): object {
  return {
    container: {
      control: false,
      description: `No \`${part}\`: o elemento em que a camada é desenhada, para uma região que entra em tela cheia ou define os próprios tokens.${extra} Padrão: \`document.body\`.`,
      table: { type: { summary: 'Element' } },
    },
  }
}
