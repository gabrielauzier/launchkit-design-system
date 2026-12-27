import { useId } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Button,
  Input,
  Label,
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from '../index'
import { containerArg } from './container-arg'

function EstimateField() {
  const id = useId()
  return (
    <div className="grid w-56 gap-2">
      <Label htmlFor={id}>Estimativa</Label>
      <Input id={id} defaultValue="2h 30m" />
    </div>
  )
}

const meta = {
  title: 'Componentes/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Painel flutuante preso a um gatilho, para um conteúdo curto que não precisa de uma janela modal.',
      },
      // The layer is portalled into the page body, so each story gets a frame
      // of its own in the documentation page.
      story: { inline: false, iframeHeight: 240 },
    },
  },
  argTypes: { ...containerArg('PopoverContent') },
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant="outline">Definir estimativa</Button>
      </PopoverTrigger>
      <PopoverContent align="start">
        <EstimateField />
      </PopoverContent>
    </Popover>
  ),
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  name: 'Aberto',
  args: { defaultOpen: true },
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Fechado: o botão abre o painel.' } },
  },
}

export const Anchored: Story = {
  name: 'Com âncora',
  parameters: {
    docs: {
      description: {
        story:
          'Com `PopoverAnchor`, o painel se alinha a outro elemento, aqui a linha inteira, e não ao botão que o abre.',
      },
    },
  },
  args: { defaultOpen: true },
  render: (args) => (
    <Popover {...args}>
      <PopoverAnchor asChild>
        <div className="flex w-80 items-center justify-between rounded-md border p-2 text-sm">
          Revisar proposta
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm">
              Estimativa
            </Button>
          </PopoverTrigger>
        </div>
      </PopoverAnchor>
      <PopoverContent align="start">
        <EstimateField />
      </PopoverContent>
    </Popover>
  ),
}
