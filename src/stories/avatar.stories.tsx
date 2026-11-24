import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '../index'

type AvatarSize = NonNullable<ComponentProps<typeof Avatar>['size']>

// Typed over the union of the component: a size added to Avatar without an
// entry here fails the typecheck.
const SIZE_LABELS: Record<AvatarSize, string> = {
  sm: 'Pequeno',
  default: 'Padrão',
  lg: 'Grande',
}

const sizes = Object.keys(SIZE_LABELS) as AvatarSize[]

// An inline picture, so the story makes no network request.
const PICTURE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%235b6cff'/%3E%3Ccircle cx='20' cy='15' r='7' fill='%23fff'/%3E%3Cpath d='M6 40a14 14 0 0 1 28 0z' fill='%23fff'/%3E%3C/svg%3E"

const meta = {
  title: 'Componentes/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Foto de uma pessoa. Enquanto a imagem não carrega, ou se ela falha, aparece o `AvatarFallback` com as iniciais.',
      },
    },
  },
  args: { size: 'default' },
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
  },
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const WithImage: Story = {
  name: 'Com imagem',
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src={PICTURE} alt="Ana Lima" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
}

export const Sizes: Story = {
  name: 'Tamanhos',
  parameters: { docs: { description: { story: 'Todos os tamanhos do avatar.' } } },
  render: (args) => (
    <div className="flex items-center gap-3">
      {sizes.map((size) => (
        <Avatar {...args} key={size} size={size} title={SIZE_LABELS[size]}>
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
}

export const WithBadge: Story = {
  name: 'Com indicador',
  parameters: {
    docs: {
      description: { story: '`AvatarBadge` marca um estado no canto do avatar, em todos os tamanhos.' },
    },
  },
  render: (args) => (
    <div className="flex items-center gap-3">
      {sizes.map((size) => (
        <Avatar {...args} key={size} size={size}>
          <AvatarFallback>AL</AvatarFallback>
          <AvatarBadge />
        </Avatar>
      ))}
    </div>
  ),
}

export const Group: Story = {
  name: 'Grupo',
  parameters: {
    docs: {
      description: { story: '`AvatarGroup` sobrepõe os avatares e `AvatarGroupCount` mostra quantos ficaram de fora.' },
    },
  },
  render: (args) => (
    <AvatarGroup>
      <Avatar {...args}>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>BR</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>CM</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  ),
}
