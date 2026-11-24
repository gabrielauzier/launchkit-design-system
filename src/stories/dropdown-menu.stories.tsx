import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Copy, Pencil, Trash2 } from 'lucide-react'

import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../index'

type ItemVariant = NonNullable<ComponentProps<typeof DropdownMenuItem>['variant']>

// Typed over the union of the component: a variant added to DropdownMenuItem
// without an entry here fails the typecheck.
const ITEM_VARIANT_LABELS: Record<ItemVariant, string> = {
  default: 'Duplicar tarefa',
  destructive: 'Excluir tarefa',
}

const itemVariants = Object.keys(ITEM_VARIANT_LABELS) as ItemVariant[]

const meta = {
  title: 'Componentes/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Menu de ações preso a um gatilho. Tem itens simples, itens de marcar, grupos de escolha única, atalhos e submenus.',
      },
      // An open menu blocks the page behind it, so each story gets a frame of
      // its own in the documentation page.
      story: { inline: false, iframeHeight: 300 },
    },
  },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Ações</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>Revisar proposta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Pencil />
            Editar
            <DropdownMenuShortcut>E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Copy />
            {ITEM_VARIANT_LABELS.default}
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Mover para outro projeto</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2 />
          {ITEM_VARIANT_LABELS.destructive}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
} satisfies Meta<typeof DropdownMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  name: 'Aberto',
  args: { defaultOpen: true },
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Fechado: o botão abre o menu.' } },
  },
}

export const ItemVariants: Story = {
  name: 'Variantes do item',
  parameters: {
    docs: { description: { story: 'Todas as variantes do `DropdownMenuItem`.' } },
  },
  args: { defaultOpen: true },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Ações</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        {itemVariants.map((variant) => (
          <DropdownMenuItem key={variant} variant={variant}>
            {ITEM_VARIANT_LABELS[variant]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const Selection: Story = {
  name: 'Itens de seleção',
  parameters: {
    docs: {
      description: {
        story:
          '`DropdownMenuCheckboxItem` liga e desliga uma opção; `DropdownMenuRadioGroup` escolhe uma entre várias. Com `inset`, o rótulo se alinha ao texto desses itens.',
      },
      story: { inline: false, iframeHeight: 340 },
    },
  },
  args: { defaultOpen: true },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Exibição</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel inset>Mostrar</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked>Tarefas concluídas</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={false}>Tarefas arquivadas</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel inset>Ordenar por</DropdownMenuLabel>
        <DropdownMenuRadioGroup value="prazo">
          <DropdownMenuRadioItem value="prazo">Prazo</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="projeto">Projeto</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="criacao">Data de criação</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const Submenu: Story = {
  name: 'Submenu',
  parameters: {
    docs: {
      description: { story: 'O submenu abre no hover ou com a seta para a direita.' },
    },
  },
  args: { defaultOpen: true },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Ações</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuItem>Editar</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Mover para</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Caixa de entrada</DropdownMenuItem>
            <DropdownMenuItem>Site novo</DropdownMenuItem>
            <DropdownMenuItem>Aplicativo</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}
