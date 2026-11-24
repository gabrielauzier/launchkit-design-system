import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Separator } from '../index'

type SeparatorOrientation = NonNullable<ComponentProps<typeof Separator>['orientation']>

const ORIENTATION_LABELS: Record<SeparatorOrientation, string> = {
  horizontal: 'Horizontal',
  vertical: 'Vertical',
}

const orientations = Object.keys(ORIENTATION_LABELS) as SeparatorOrientation[]

const meta = {
  title: 'Componentes/Separator',
  component: Separator,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Linha que separa dois conteúdos. É decorativa por padrão; com `decorative={false}` é anunciada como separador.',
      },
    },
  },
  args: { orientation: 'horizontal', decorative: true },
  argTypes: {
    orientation: { control: 'inline-radio', options: orientations },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Padrão',
  render: (args) => (
    <div className="flex h-24 w-72 items-center justify-center">
      <Separator {...args} />
    </div>
  ),
}

export const Horizontal: Story = {
  name: 'Horizontal',
  args: { orientation: 'horizontal' },
  render: (args) => (
    <div className="w-72 text-sm">
      <p>Caixa de entrada</p>
      <Separator {...args} className="my-3" />
      <p>Hoje</p>
    </div>
  ),
}

export const Vertical: Story = {
  name: 'Vertical',
  args: { orientation: 'vertical' },
  render: (args) => (
    <div className="flex h-5 items-center gap-3 text-sm">
      <span>Tarefas</span>
      <Separator {...args} />
      <span>Projetos</span>
      <Separator {...args} />
      <span>Relatórios</span>
    </div>
  ),
}
