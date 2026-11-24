import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChevronsUpDown } from 'lucide-react'

import {
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../index'

function ProjectList() {
  return (
    <>
      <CommandInput placeholder="Buscar projeto" aria-label="Buscar projeto" />
      <CommandList>
        <CommandEmpty>Nenhum projeto encontrado.</CommandEmpty>
        <CommandGroup heading="Projetos">
          <CommandItem>Site novo</CommandItem>
          <CommandItem>Aplicativo</CommandItem>
          <CommandItem disabled>Suporte</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Outros">
          <CommandItem>Caixa de entrada</CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  )
}

const meta = {
  title: 'Componentes/Command',
  component: Command,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Lista com busca e navegação por teclado. Sozinha é uma lista filtrável; dentro de um `Popover` vira um seletor com busca.',
      },
    },
  },
  args: { label: 'Projetos' },
} satisfies Meta<typeof Command>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  name: 'Aberto',
  parameters: {
    docs: {
      description: { story: 'Dentro de um `Popover` aberto, como seletor de projeto.' },
      // The layer is portalled into the page body, so the story gets a frame
      // of its own in the documentation page.
      story: { inline: false, iframeHeight: 340 },
    },
  },
  render: (args) => (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-56 justify-between">
          Escolher projeto
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56 p-0">
        <Command {...args}>
          <ProjectList />
        </Command>
      </PopoverContent>
    </Popover>
  ),
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Direto na página, sem camada.' } },
  },
  args: { className: 'w-72 rounded-lg border' },
  render: (args) => (
    <Command {...args}>
      <ProjectList />
    </Command>
  ),
}

export const Empty: Story = {
  name: 'Sem resultado',
  parameters: {
    docs: { description: { story: 'Quando a busca não encontra nenhum item, aparece o `CommandEmpty`.' } },
  },
  args: { className: 'w-72 rounded-lg border' },
  render: (args) => (
    <Command {...args}>
      <CommandInput defaultValue="Financeiro" aria-label="Buscar projeto" />
      <CommandList>
        <CommandEmpty>Nenhum projeto encontrado.</CommandEmpty>
        <CommandGroup heading="Projetos">
          <CommandItem>Site novo</CommandItem>
          <CommandItem>Aplicativo</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}
