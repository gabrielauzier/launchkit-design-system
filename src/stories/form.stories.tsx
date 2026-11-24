import { useEffect } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useForm } from 'react-hook-form'

import {
  Button,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from '../index'

type ProjectValues = { name: string; client: string }

/**
 * A small form that brings its own react-hook-form context: `Form` is the
 * provider, and the fields below read it. `validateOnMount` runs the rules
 * right away, so the error state shows without a submit.
 */
function ProjectForm({ validateOnMount = false }: { validateOnMount?: boolean }) {
  const form = useForm<ProjectValues>({ defaultValues: { name: '', client: '' } })
  const { trigger } = form

  useEffect(() => {
    if (validateOnMount) void trigger()
  }, [trigger, validateOnMount])

  return (
    <Form {...form}>
      <form className="grid w-80 gap-4" noValidate onSubmit={form.handleSubmit(() => {})}>
        <FormField
          control={form.control}
          name="name"
          rules={{
            required: 'Informe o nome do projeto.',
            minLength: { value: 3, message: 'Use pelo menos 3 caracteres.' },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome do projeto</FormLabel>
              <FormControl>
                <Input placeholder="Ex.: Site novo" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="client"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cliente</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>Opcional. Aparece nos relatórios.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="justify-self-start">
          Salvar
        </Button>
      </form>
    </Form>
  )
}

// `Form` is the provider of react-hook-form and takes the whole return of
// `useForm`, which the stories build inside their render. The meta and the
// stories are therefore not typed over the props of `Form`.
const meta = {
  title: 'Componentes/Form',
  component: Form,
  subcomponents: { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage },
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Peças para montar um formulário com react-hook-form. O `Form` dá o contexto; `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription` e `FormMessage` ligam o rótulo, o campo e a mensagem de erro.',
      },
    },
    controls: { disable: true },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: {
      description: { story: 'Enviar com o nome vazio ou com menos de 3 caracteres mostra o erro.' },
    },
  },
  render: () => <ProjectForm />,
}

export const Invalid: Story = {
  name: 'Com erro',
  parameters: {
    docs: {
      description: {
        story:
          'Com erro, o rótulo e a mensagem passam para a cor de erro e o campo recebe `aria-invalid`.',
      },
    },
  },
  render: () => <ProjectForm validateOnMount />,
}
