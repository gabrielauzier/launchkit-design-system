import type { Meta, StoryObj } from '@storybook/react-vite'

import { Progress } from '../index'

const meta = {
  title: 'Componentes/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Barra de progresso de 0 a 100. Sem `value`, a barra fica vazia.',
      },
    },
  },
  args: { value: 40, 'aria-label': 'Progresso do projeto', className: 'w-72' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Empty: Story = {
  name: 'Vazio',
  args: { value: 0 },
}

export const Complete: Story = {
  name: 'Completo',
  args: { value: 100 },
}
