import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Check } from 'lucide-react'

import { Badge } from '../index'

type BadgeVariant = NonNullable<ComponentProps<typeof Badge>['variant']>

// Typed over the union of the component: a variant added to Badge without an
// entry here fails the typecheck.
const VARIANT_LABELS: Record<BadgeVariant, string> = {
  default: 'Padrão',
  secondary: 'Secundário',
  destructive: 'Destrutivo',
  outline: 'Contorno',
  ghost: 'Fantasma',
  link: 'Link',
}

const variants = Object.keys(VARIANT_LABELS) as BadgeVariant[]

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Etiqueta curta para um estado ou uma contagem. A variante define a ênfase.',
      },
    },
  },
  args: { children: 'Em andamento' },
  argTypes: {
    variant: { control: 'select', options: variants },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Variants: Story = {
  name: 'Variantes',
  parameters: { docs: { description: { story: 'Todas as variantes da etiqueta.' } } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Badge {...args} key={variant} variant={variant}>
          {VARIANT_LABELS[variant]}
        </Badge>
      ))}
    </div>
  ),
}

export const WithIcon: Story = {
  name: 'Com ícone',
  args: { variant: 'secondary' },
  render: (args) => (
    <Badge {...args}>
      <Check />
      Concluída
    </Badge>
  ),
}

export const AsLink: Story = {
  name: 'Como link',
  parameters: {
    docs: {
      description: {
        story: 'Com `asChild`, a etiqueta veste o elemento filho, aqui um link com estado de hover.',
      },
    },
  },
  args: { asChild: true, variant: 'outline' },
  render: (args) => (
    <Badge {...args}>
      <a href="#tarefas">12 tarefas</a>
    </Badge>
  ),
}
