import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react'

import { ToggleGroup, ToggleGroupItem } from '../index'

const items = (
  <>
    <ToggleGroupItem value="violao">Violão</ToggleGroupItem>
    <ToggleGroupItem value="teclado">Teclado</ToggleGroupItem>
    <ToggleGroupItem value="voz">Voz</ToggleGroupItem>
  </>
)

const meta = {
  title: 'Componentes/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Grupo de botões de dois estados. Com `type="single"` é uma escolha entre opções; com `type="multiple"`, várias ficam ligadas ao mesmo tempo. Diferente das Tabs, não tem painéis: só informa o valor escolhido.',
      },
    },
  },
  argTypes: {
    type: { control: false, description: '`single` para uma escolha, `multiple` para várias.' },
    variant: { control: 'inline-radio', options: ['default', 'outline'], description: 'Aparência dos itens.' },
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'], description: 'Altura dos itens.' },
    disabled: { description: 'Desabilita o grupo inteiro.' },
  },
  args: { type: 'single', defaultValue: 'violao', variant: 'outline', 'aria-label': 'Instrumento' },
  render: (args) => <ToggleGroup {...args}>{items}</ToggleGroup>,
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Escolha única' }

export const Multiple: Story = {
  name: 'Várias escolhas',
  args: { type: 'multiple', defaultValue: ['violao', 'voz'], 'aria-label': 'Instrumentos' },
}

export const Plain: Story = {
  name: 'Sem contorno',
  args: { variant: 'default' },
}

export const Icons: Story = {
  name: 'Só ícones',
  args: { defaultValue: 'esquerda', 'aria-label': 'Alinhamento' },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="esquerda" aria-label="À esquerda">
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="centro" aria-label="Ao centro">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="direita" aria-label="À direita">
        <AlignRight />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const DisabledItem: Story = {
  name: 'Item desabilitado',
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="violao">Violão</ToggleGroupItem>
      <ToggleGroupItem value="teclado">Teclado</ToggleGroupItem>
      <ToggleGroupItem value="voz" disabled>
        Voz
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true },
}
