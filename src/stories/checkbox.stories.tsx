import { useId } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Checkbox, Label } from '../index'

const meta = {
  title: 'Componentes/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Caixa de seleção para uma opção que pode ser marcada ou desmarcada.',
      },
    },
  },
  args: { disabled: false },
  render: function Render(args) {
    const id = useId()
    return (
      <div className="flex items-center gap-2">
        <Checkbox {...args} id={id} />
        <Label htmlFor={id}>Tarefa faturável</Label>
      </div>
    )
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Checked: Story = {
  name: 'Marcado',
  args: { defaultChecked: true },
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true },
}

export const DisabledChecked: Story = {
  name: 'Desabilitado e marcado',
  args: { disabled: true, defaultChecked: true },
}

export const Invalid: Story = {
  name: 'Inválido',
  parameters: {
    docs: { description: { story: 'Com `aria-invalid`, a borda passa para a cor de erro.' } },
  },
  args: { 'aria-invalid': true },
}
