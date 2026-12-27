import { useEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

// The text size classes found in the 30 components of `components/ui`, from
// the smallest to the largest. The class names are written in full so that
// Tailwind generates them.
const TEXT_SIZES: { className: string; usedBy: string }[] = [
  { className: 'text-[10.5px]', usedBy: 'date-range-picker' },
  { className: 'text-[11px]', usedBy: 'calendar, date-range-picker' },
  { className: 'text-[12px]', usedBy: 'date-range-picker' },
  {
    className: 'text-xs',
    usedBy:
      'avatar, badge, button, date-range-picker, dropdown-menu, duration-input, select, tooltip',
  },
  {
    className: 'text-sm',
    usedBy:
      'avatar, button, calendar, card, command, date-picker-input, dialog, dropdown-menu, form, input, label, monthpicker, select, table, tabs',
  },
  { className: 'text-base', usedBy: 'input' },
  { className: 'text-lg', usedBy: 'dialog' },
]

/** One line of text in a size class, with the size the browser computed for it. */
function TextSample({ className, usedBy }: { className: string; usedBy: string }) {
  const sample = useRef<HTMLParagraphElement>(null)
  const [computed, setComputed] = useState('')

  useEffect(() => {
    if (!sample.current) return
    const style = getComputedStyle(sample.current)
    setComputed(`${style.fontSize} / ${style.lineHeight}`)
  }, [])

  return (
    <li className="flex flex-col gap-1 border-b pb-4 last:border-b-0">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <code className="text-xs font-medium">{className}</code>
        <code className="text-xs text-muted-foreground">{computed}</code>
        <span className="text-xs text-muted-foreground">Usado em: {usedBy}</span>
      </div>
      <p ref={sample} className={className}>
        O rato roeu a roupa do rei de Roma. 0123456789
      </p>
    </li>
  )
}

function Typography() {
  const [fontStack, setFontStack] = useState('')

  useEffect(() => {
    setFontStack(getComputedStyle(document.body).fontFamily)
  }, [])

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Família tipográfica</h2>
        <p className="text-sm text-muted-foreground">
          A folha de estilos declara a pilha de fontes e não baixa arquivos de fonte. Carregar a
          Geist é decisão do app que consome o pacote.
        </p>
        <code className="rounded-md border bg-card p-3 text-sm" data-font-stack>
          {fontStack}
        </code>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Tamanhos de texto</h2>
        <ul className="flex flex-col gap-4">
          {TEXT_SIZES.map((size) => (
            <TextSample key={size.className} {...size} />
          ))}
        </ul>
      </section>
    </div>
  )
}

const meta = {
  title: 'Fundamentos/Tipografia',
  component: Typography,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A pilha de fontes e os tamanhos de texto que os componentes usam.',
      },
    },
  },
} satisfies Meta<typeof Typography>

export default meta
type Story = StoryObj<typeof meta>

export const Scale: Story = { name: 'Escala' }
