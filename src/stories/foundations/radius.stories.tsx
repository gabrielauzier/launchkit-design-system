import { useEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

// The radius steps of `styles/theme.css`, each derived from `--radius`. The
// class names are written in full so that Tailwind generates them.
const RADIUS_STEPS: { name: string; className: string; formula: string }[] = [
  { name: 'sm', className: 'rounded-sm', formula: 'calc(var(--radius) - 4px)' },
  { name: 'md', className: 'rounded-md', formula: 'calc(var(--radius) - 2px)' },
  { name: 'lg', className: 'rounded-lg', formula: 'var(--radius)' },
  { name: 'xl', className: 'rounded-xl', formula: 'calc(var(--radius) + 4px)' },
  { name: '2xl', className: 'rounded-2xl', formula: 'calc(var(--radius) + 8px)' },
  { name: '3xl', className: 'rounded-3xl', formula: 'calc(var(--radius) + 12px)' },
  { name: '4xl', className: 'rounded-4xl', formula: 'calc(var(--radius) + 16px)' },
]

/** A box with one radius step and the radius the browser computed for it. */
function RadiusSample({ name, className, formula }: (typeof RADIUS_STEPS)[number]) {
  const box = useRef<HTMLDivElement>(null)
  const [computed, setComputed] = useState('')

  useEffect(() => {
    if (box.current) setComputed(getComputedStyle(box.current).borderTopLeftRadius)
  }, [])

  return (
    <li className="flex flex-col gap-2">
      <div ref={box} aria-hidden className={`size-24 border bg-accent ${className}`} />
      <div className="flex flex-col">
        <code className="text-xs font-medium">{name}</code>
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
        Todos os passos derivam do token <code className="font-medium">--radius</code>, que vale{' '}
        <code className="font-medium" data-radius-base>
          {base}
        </code>
        . Mudar o token muda os sete passos.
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
        component: 'O token de raio e os sete passos que os componentes usam.',
      },
    },
  },
} satisfies Meta<typeof Radius>

export default meta
type Story = StoryObj<typeof meta>

export const Steps: Story = { name: 'Passos' }
