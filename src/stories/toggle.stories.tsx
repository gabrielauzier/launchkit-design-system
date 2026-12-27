import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bold, VolumeX } from 'lucide-react'

import { Toggle } from '../index'

type ToggleVariant = NonNullable<ComponentProps<typeof Toggle>['variant']>
type ToggleSize = NonNullable<ComponentProps<typeof Toggle>['size']>

// Typed over the unions of the component: a variant or size added to Toggle
// without an entry here fails the typecheck.
const VARIANT_LABELS: Record<ToggleVariant, string> = { default: 'Padrão', outline: 'Contorno' }
const SIZE_LABELS: Record<ToggleSize, string> = { sm: 'Pequeno', default: 'Padrão', lg: 'Grande' }

const meta = {
  title: 'Componentes/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Botão de dois estados, ligado ou desligado, para uma opção dentro de uma barra de ferramentas. Para uma preferência em um formulário, use o Switch. Só com ícone, dê um nome com `aria-label`.',
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: Object.keys(VARIANT_LABELS), description: 'Aparência do botão.' },
    size: { control: 'inline-radio', options: Object.keys(SIZE_LABELS), description: 'Altura do botão.' },
    defaultPressed: { description: 'Começa ligado.' },
    disabled: { description: 'Impede a mudança de estado.' },
  },
  args: { variant: 'default', size: 'default', defaultPressed: false, disabled: false, children: 'Negrito' },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Pressed: Story = {
  name: 'Ligado',
  args: { defaultPressed: true },
}

export const Outline: Story = {
  name: 'Contorno',
  args: { variant: 'outline' },
}

export const IconOnly: Story = {
  name: 'Só ícone',
  args: { 'aria-label': 'Silenciar', children: <VolumeX /> },
}

export const WithIcon: Story = {
  name: 'Ícone e texto',
  args: {
    children: (
      <>
        <Bold /> Negrito
      </>
    ),
  },
}

export const Sizes: Story = {
  name: 'Tamanhos',
  render: (args) => (
    <div className="flex items-center gap-2">
      {(Object.keys(SIZE_LABELS) as ToggleSize[]).map((size) => (
        <Toggle key={size} {...args} size={size} variant="outline">
          {SIZE_LABELS[size]}
        </Toggle>
      ))}
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true },
}
