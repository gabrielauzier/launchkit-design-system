import { useId } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input, Label } from '../index'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Campo de texto de uma linha. Aceita os atributos de um `input` nativo e mostra o estado inválido por `aria-invalid`.',
      },
    },
  },
  args: { type: 'text', placeholder: 'Ex.: Revisar proposta', disabled: false },
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'search', 'file'] },
  },
  // Each story gets an id of its own, so the label still points at the right
  // field when several stories share the documentation page.
  render: function Render(args) {
    const id = useId()
    return (
      <div className="grid w-72 gap-2">
        <Label htmlFor={id}>Nome da tarefa</Label>
        <Input {...args} id={id} />
      </div>
    )
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Filled: Story = {
  name: 'Preenchido',
  args: { defaultValue: 'Revisar proposta' },
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true, defaultValue: 'Revisar proposta' },
}

export const Invalid: Story = {
  name: 'Inválido',
  parameters: {
    docs: { description: { story: 'Com `aria-invalid`, a borda passa para a cor de erro.' } },
  },
  args: { 'aria-invalid': true },
}

export const FileUpload: Story = {
  name: 'Arquivo',
  args: { type: 'file', placeholder: undefined },
  render: function Render(args) {
    const id = useId()
    return (
      <div className="grid w-72 gap-2">
        <Label htmlFor={id}>Anexo</Label>
        <Input {...args} id={id} />
      </div>
    )
  },
}
