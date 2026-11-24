import { useId, useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label, Switch } from '../index'

type SwitchProps = ComponentProps<typeof Switch>

// Switch is controlled: it only moves when `checked` changes. The field keeps
// the state, starting from the story's `checked`, so the story answers clicks.
function SwitchField({ checked: initialChecked, onCheckedChange, ...props }: SwitchProps) {
  const id = useId()
  const [checked, setChecked] = useState(initialChecked)
  return (
    <div className="flex items-center gap-2">
      <Switch
        {...props}
        id={id}
        checked={checked}
        onCheckedChange={(next) => {
          setChecked(next)
          onCheckedChange(next)
        }}
      />
      <Label htmlFor={id}>Lembrete diário</Label>
    </div>
  )
}

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Chave de ligar e desligar com efeito imediato. É controlada: recebe `checked` e avisa a mudança por `onCheckedChange`.',
      },
    },
  },
  args: { checked: false, disabled: false, onCheckedChange: () => {} },
  // The key remounts the field when the `checked` control changes.
  render: (args) => <SwitchField {...args} key={String(args.checked)} />,
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Checked: Story = {
  name: 'Ligado',
  args: { checked: true },
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true },
}

export const DisabledChecked: Story = {
  name: 'Desabilitado e ligado',
  args: { disabled: true, checked: true },
}
