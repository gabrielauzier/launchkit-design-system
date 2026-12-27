import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '../index'
import { containerArg } from './container-arg'

type SelectProps = ComponentProps<typeof Select>
type TriggerSize = NonNullable<ComponentProps<typeof SelectTrigger>['size']>

// Typed over the union of the component: a size added to SelectTrigger
// without an entry here fails the typecheck.
const SIZE_LABELS: Record<TriggerSize, string> = {
  default: 'Padrão',
  sm: 'Pequeno',
}

const sizes = Object.keys(SIZE_LABELS) as TriggerSize[]

function StatusSelect({
  size,
  invalid = false,
  label = 'Situação da tarefa',
  ...props
}: SelectProps & { size?: TriggerSize; invalid?: boolean; label?: string }) {
  return (
    <Select {...props}>
      <SelectTrigger size={size} aria-label={label} aria-invalid={invalid || undefined} className="w-48">
        <SelectValue placeholder="Escolha a situação" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Abertas</SelectLabel>
          <SelectItem value="a-fazer">A fazer</SelectItem>
          <SelectItem value="em-andamento">Em andamento</SelectItem>
          <SelectItem value="bloqueada" disabled>
            Bloqueada
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Fechadas</SelectLabel>
          <SelectItem value="concluida">Concluída</SelectItem>
          <SelectItem value="cancelada">Cancelada</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

const meta = {
  title: 'Componentes/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Lista de escolha única. O tamanho fica no `SelectTrigger`; os itens podem vir em grupos com rótulo e separador.',
      },
      // An open list blocks the page behind it, so each story gets a frame of
      // its own in the documentation page.
      story: { inline: false, iframeHeight: 120 },
    },
  },
  argTypes: { ...containerArg('SelectContent') },
  args: { disabled: false },
  render: (args) => <StatusSelect {...args} />,
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  name: 'Aberto',
  parameters: {
    docs: { story: { inline: false, iframeHeight: 360 } },
    // The list opens with the selected item over the trigger, so it needs
    // room above the trigger as well as below.
    layout: 'centered',
  },
  args: { defaultOpen: true, defaultValue: 'em-andamento' },
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Fechado e sem valor: mostra o texto de `placeholder`.' } },
  },
}

export const Sizes: Story = {
  name: 'Tamanhos',
  parameters: { docs: { description: { story: 'Todos os tamanhos do `SelectTrigger`.' } } },
  args: { defaultValue: 'a-fazer' },
  render: (args) => (
    <div className="flex items-center gap-3">
      {sizes.map((size) => (
        <StatusSelect {...args} key={size} size={size} label={SIZE_LABELS[size]} />
      ))}
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true, defaultValue: 'concluida' },
}

export const Invalid: Story = {
  name: 'Inválido',
  parameters: {
    docs: { description: { story: 'Com `aria-invalid` no `SelectTrigger`, a borda passa para a cor de erro.' } },
  },
  render: (args) => <StatusSelect {...args} invalid />,
}
