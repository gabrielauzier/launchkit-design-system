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
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Peças para montar um formulário com react-hook-form. O `Form` dá o contexto; `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription` e `FormMessage` ligam o rótulo, o campo e a mensagem de erro.',
      },
    },
  },
  // One table for all the parts, grouped by part. The docs addon reads no
  // prop from them (a tab per part would say "no controls"), and the stories
  // take no args, so no row has a control: the table says what each part takes.
  argTypes: {
    '...form': {
      control: false,
      description:
        'O `Form` recebe, espalhado, tudo o que `useForm` devolve: `<Form {...form}>`.',
      table: { category: 'Form', type: { summary: 'UseFormReturn' } },
    },
    name: {
      control: false,
      description: 'Nome do campo nos valores do formulário.',
      type: { name: 'string', required: true },
      table: { category: 'FormField', type: { summary: 'FieldPath<TFieldValues>' } },
    },
    control: {
      control: false,
      description: 'O `control` devolvido por `useForm`. Sem ele, o campo usa o do `Form` em volta.',
      table: { category: 'FormField', type: { summary: 'Control<TFieldValues>' } },
    },
    render: {
      control: false,
      description:
        'Desenha o campo. Recebe `field` (para espalhar no controle), `fieldState` e `formState`.',
      type: { name: 'function', required: true },
      table: {
        category: 'FormField',
        type: { summary: '({ field, fieldState, formState }) => ReactElement' },
      },
    },
    rules: {
      control: false,
      description:
        'Regras de validação do react-hook-form: `required`, `minLength`, `validate` e as demais.',
      table: { category: 'FormField', type: { summary: 'RegisterOptions' } },
    },
    defaultValue: {
      control: false,
      description: 'Valor inicial do campo, quando não vem de `defaultValues` do `useForm`.',
      table: { category: 'FormField', type: { summary: 'FieldPathValue<TFieldValues, TName>' } },
    },
    disabled: {
      control: false,
      description: 'Desabilita o campo e tira o valor dele do envio.',
      table: { category: 'FormField', type: { summary: 'boolean' } },
    },
    shouldUnregister: {
      control: false,
      description: 'Remove o valor do formulário quando o campo sai da tela.',
      table: { category: 'FormField', type: { summary: 'boolean' } },
    },
    className: {
      control: false,
      description:
        'Classes a mais. `FormItem`, `FormLabel`, `FormDescription` e `FormMessage` aceitam `className` e os atributos do elemento que desenham.',
      table: {
        category: 'FormItem, FormLabel, FormDescription e FormMessage',
        type: { summary: 'string' },
      },
    },
    children: {
      control: false,
      description:
        'Conteúdo da parte. No `FormControl`, um único elemento, que recebe o `id`, o `aria-describedby` e o `aria-invalid` do campo. No `FormMessage`, o texto mostrado quando o campo não tem erro.',
      table: {
        category: 'FormItem, FormLabel, FormControl, FormDescription e FormMessage',
        type: { summary: 'ReactNode' },
      },
    },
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
