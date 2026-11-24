import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus } from 'lucide-react'

import { Button } from '../index'

type ButtonVariant = NonNullable<ComponentProps<typeof Button>['variant']>
type ButtonSize = NonNullable<ComponentProps<typeof Button>['size']>

// Typed over the unions of the component: a variant or size added to Button
// without an entry here fails the typecheck.
const VARIANT_LABELS: Record<ButtonVariant, string> = {
  default: 'Padrão',
  destructive: 'Destrutivo',
  outline: 'Contorno',
  secondary: 'Secundário',
  ghost: 'Fantasma',
  link: 'Link',
}

const SIZE_LABELS: Record<ButtonSize, string> = {
  default: 'Padrão',
  xs: 'Extra pequeno',
  sm: 'Pequeno',
  lg: 'Grande',
  icon: 'Ícone',
  'icon-xs': 'Ícone extra pequeno',
  'icon-sm': 'Ícone pequeno',
  'icon-lg': 'Ícone grande',
}

const variants = Object.keys(VARIANT_LABELS) as ButtonVariant[]
const sizes = Object.keys(SIZE_LABELS) as ButtonSize[]

const meta = {
  title: 'Componentes/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Botão de ação. A variante define a ênfase e o tamanho define a altura.',
      },
    },
  },
  args: { children: 'Salvar' },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: sizes },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Variants: Story = {
  name: 'Variantes',
  parameters: { docs: { description: { story: 'Todas as variantes do botão.' } } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {VARIANT_LABELS[variant]}
        </Button>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  name: 'Tamanhos',
  parameters: {
    docs: {
      description: {
        story: 'Todos os tamanhos. Os tamanhos de ícone levam só um ícone e um nome acessível.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map((size) =>
        size.startsWith('icon') ? (
          <Button {...args} key={size} size={size} aria-label={SIZE_LABELS[size]}>
            <Plus />
          </Button>
        ) : (
          <Button {...args} key={size} size={size}>
            {SIZE_LABELS[size]}
          </Button>
        ),
      )}
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true },
}
