import { useEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

// The radius classes found in the 30 components of `components/ui`, plus the
// steps of `styles/theme.css` no component uses yet. The seven steps from
// `sm` to `4xl` derive from `--radius`; the others are fixed values. The class
// names are written in full so that Tailwind generates them, and
// `foundations.test.tsx` fails when a component uses a class missing here.
// `corner` is the corner the sample reads its radius from, for the classes
// that round one side only; the top left one when absent.
const RADIUS_STEPS: {
  name: string
  className: string
  formula: string
  corner?: 'borderTopLeftRadius' | 'borderTopRightRadius'
}[] = [
  { name: 'none', className: 'rounded-none', formula: '0' },
  { name: 'xs', className: 'rounded-xs', formula: '0.125rem, padrão do Tailwind' },
  { name: '[4px]', className: 'rounded-[4px]', formula: '4px, valor fixo' },
  { name: 'rounded', className: 'rounded', formula: '0.25rem, padrão do Tailwind' },
  { name: 'sm', className: 'rounded-sm', formula: 'calc(var(--radius) - 4px)' },
  { name: 'md', className: 'rounded-md', formula: 'calc(var(--radius) - 2px)' },
  { name: 'lg', className: 'rounded-lg', formula: 'var(--radius)' },
  { name: 'l-lg', className: 'rounded-l-lg', formula: 'var(--radius), só nos cantos da esquerda' },
  {
    name: 'r-lg',
    className: 'rounded-r-lg',
    formula: 'var(--radius), só nos cantos da direita',
    corner: 'borderTopRightRadius',
  },
  { name: 'xl', className: 'rounded-xl', formula: 'calc(var(--radius) + 4px)' },
  { name: '2xl', className: 'rounded-2xl', formula: 'calc(var(--radius) + 8px)' },
  { name: '3xl', className: 'rounded-3xl', formula: 'calc(var(--radius) + 12px)' },
  { name: '4xl', className: 'rounded-4xl', formula: 'calc(var(--radius) + 16px)' },
  { name: 'full', className: 'rounded-full', formula: 'círculo ou pílula' },
]

/** A box with one radius step and the radius the browser computed for it. */
function RadiusSample({
  name,
  className,
  formula,
  corner = 'borderTopLeftRadius',
}: (typeof RADIUS_STEPS)[number]) {
  const box = useRef<HTMLDivElement>(null)
  const [computed, setComputed] = useState('')

  useEffect(() => {
    if (box.current) setComputed(getComputedStyle(box.current)[corner])
  }, [corner])

  return (
    <li className="flex flex-col gap-2">
      <div ref={box} aria-hidden className={`size-24 border bg-accent ${className}`} />
      <div className="flex flex-col">
        <code className="text-xs font-medium">{className}</code>
        <code className="text-xs text-muted-foreground" data-radius-value={name}>
          {computed}
        </code>
        <code className="text-xs text-muted-foreground">{formula}</code>
      </div>
    </li>
  )
}

function Radius() {
  const [base, setBase] = useState('')

  useEffect(() => {
    setBase(getComputedStyle(document.documentElement).getPropertyValue('--radius').trim())
  }, [])

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-muted-foreground">
        O token <code className="font-medium">--radius</code> vale{' '}
        <code className="font-medium" data-radius-base>
          {base}
        </code>
        . Os sete passos de <code className="font-medium">rounded-sm</code> a{' '}
        <code className="font-medium">rounded-4xl</code> derivam dele: mudar o token muda os sete.
        Os outros raios têm valor fixo.
      </p>
      <ul className="flex flex-wrap gap-6">
        {RADIUS_STEPS.map((step) => (
          <RadiusSample key={step.name} {...step} />
        ))}
      </ul>
    </div>
  )
}

const meta = {
  title: 'Fundamentos/Raio',
  component: Radius,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'O token de raio e todos os raios que os componentes usam.',
      },
    },
  },
} satisfies Meta<typeof Radius>

export default meta
type Story = StoryObj<typeof meta>

export const Steps: Story = { name: 'Passos' }
