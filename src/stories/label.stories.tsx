import { useId } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Checkbox, Input, Label } from '../index'

const meta = {
  title: 'Componentes/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Rótulo de um campo. Ligado ao campo por `htmlFor`, dá a ele o nome acessível e leva o foco ao clique.',
      },
    },
  },
  args: { children: 'Nome do projeto' },
  render: function Render(args) {
    const id = useId()
    return (
      <div className="grid w-72 gap-2">
        <Label {...args} htmlFor={id} />
        <Input id={id} placeholder="Ex.: Site novo" />
      </div>
    )
  },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const WithCheckbox: Story = {
  name: 'Com caixa de seleção',
  args: { children: 'Tarefa faturável' },
  render: function Render(args) {
    const id = useId()
    return (
      <div className="flex items-center gap-2">
        <Checkbox id={id} />
        <Label {...args} htmlFor={id} />
      </div>
    )
  },
}

export const Disabled: Story = {
  name: 'Campo desabilitado',
  parameters: {
    docs: {
      description: {
        story:
          'O rótulo fica esmaecido quando vem logo depois de um campo desabilitado que tem a classe `peer`.',
      },
    },
  },
  args: { children: 'Tarefa faturável' },
  render: function Render(args) {
    const id = useId()
    return (
      <div className="flex items-center gap-2">
        <Checkbox id={id} disabled />
        <Label {...args} htmlFor={id} />
      </div>
    )
  },
}
