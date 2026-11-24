import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '../index'

type TabsListVariant = NonNullable<ComponentProps<typeof TabsList>['variant']>
type TabsProps = ComponentProps<typeof Tabs>

// Typed over the union of the component: a variant added to TabsList without
// an entry here fails the typecheck.
const VARIANT_LABELS: Record<TabsListVariant, string> = {
  default: 'Padrão',
  line: 'Linha',
}

const variants = Object.keys(VARIANT_LABELS) as TabsListVariant[]

function ExampleTabs({
  variant,
  disabledTab = false,
  ...props
}: TabsProps & { variant?: TabsListVariant; disabledTab?: boolean }) {
  return (
    <Tabs defaultValue="hoje" {...props}>
      <TabsList variant={variant}>
        <TabsTrigger value="hoje">Hoje</TabsTrigger>
        <TabsTrigger value="semana">Semana</TabsTrigger>
        <TabsTrigger value="mes" disabled={disabledTab}>
          Mês
        </TabsTrigger>
      </TabsList>
      <TabsContent value="hoje" className="text-sm">
        3 tarefas para hoje.
      </TabsContent>
      <TabsContent value="semana" className="text-sm">
        12 tarefas nesta semana.
      </TabsContent>
      <TabsContent value="mes" className="text-sm">
        40 tarefas neste mês.
      </TabsContent>
    </Tabs>
  )
}

const meta = {
  title: 'Componentes/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Abas que alternam entre conteúdos da mesma tela. A variante fica no `TabsList` e a orientação no `Tabs`.',
      },
    },
  },
  args: { orientation: 'horizontal' },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
  render: (args) => <ExampleTabs {...args} />,
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Variants: Story = {
  name: 'Variantes',
  parameters: { docs: { description: { story: 'Todas as variantes do `TabsList`.' } } },
  render: (args) => (
    <div className="grid gap-8">
      {variants.map((variant) => (
        <div key={variant} className="grid gap-2">
          <span className="text-muted-foreground text-xs">{VARIANT_LABELS[variant]}</span>
          <ExampleTabs {...args} variant={variant} />
        </div>
      ))}
    </div>
  ),
}

export const Vertical: Story = {
  name: 'Vertical',
  args: { orientation: 'vertical' },
  render: (args) => (
    <div className="flex gap-12">
      {variants.map((variant) => (
        <ExampleTabs {...args} key={variant} variant={variant} />
      ))}
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Aba desabilitada',
  render: (args) => <ExampleTabs {...args} disabledTab />,
}
