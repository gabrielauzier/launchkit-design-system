import type { Meta, StoryObj } from '@storybook/react-vite'

import { Slider } from '../index'

const meta = {
  title: 'Componentes/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Controle deslizante para escolher um valor numérico dentro de uma faixa. Aceita teclado (setas, Home e End) e um ponto de arraste por valor. Dê um nome com `aria-label`: ele vai para o ponto de arraste, que é o que o leitor de tela anuncia.',
      },
    },
  },
  argTypes: {
    defaultValue: { description: 'Valor inicial, um por ponto de arraste.' },
    min: { description: 'Menor valor da faixa.' },
    max: { description: 'Maior valor da faixa.' },
    step: { description: 'Quanto cada passo do teclado ou do arraste muda o valor.' },
    disabled: { description: 'Impede a mudança do valor.' },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'], description: 'Direção do controle.' },
  },
  args: { 'aria-label': 'Volume', defaultValue: [60], min: 0, max: 100, step: 1, disabled: false },
  render: (args) => (
    <div className="w-64">
      <Slider {...args} />
    </div>
  ),
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Steps: Story = {
  name: 'Com passos',
  args: { 'aria-label': 'Velocidade', defaultValue: [1], min: 0.25, max: 4, step: 0.25 },
  parameters: {
    docs: { description: { story: 'De 0,25 a 4, de 0,25 em 0,25.' } },
  },
}

export const Range: Story = {
  name: 'Faixa',
  args: { 'aria-label': 'Faixa de preço', defaultValue: [20, 70] },
  parameters: {
    docs: { description: { story: 'Dois valores: um ponto de arraste para cada ponta da faixa.' } },
  },
}

export const Vertical: Story = {
  name: 'Vertical',
  args: { orientation: 'vertical' },
  render: (args) => (
    <div className="h-48">
      <Slider {...args} />
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true },
}
