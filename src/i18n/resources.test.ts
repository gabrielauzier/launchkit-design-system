import { describe, expect, it } from 'vitest'

import { designSystemResources } from './resources'

// The app's texts for these keys, from frontend/src/locales, written out so
// the package does not read a file of the app.
const APP_TEXTS = {
  en: {
    apply: 'Apply',
    cancel: 'Cancel',
    customRange: 'Custom range…',
    fromLabel: 'From',
    futureDateError: "End date can't be after today",
    pickRange: 'Pick a start and end date',
    rangeTooWideError: 'Range is too wide (max {{years}} years)',
    reset: 'Reset',
    toLabel: 'To',
  },
  'pt-BR': {
    apply: 'Aplicar',
    cancel: 'Cancelar',
    customRange: 'Período personalizado…',
    fromLabel: 'De',
    futureDateError: 'A data final não pode ser posterior a hoje',
    pickRange: 'Escolha uma data inicial e final',
    rangeTooWideError: 'O intervalo é muito amplo (máx. {{years}} anos)',
    reset: 'Redefinir',
    toLabel: 'Até',
  },
}

const LANGUAGES = ['en', 'pt-BR'] as const

describe('designSystemResources', () => {
  it('has exactly the nine common.dateRange keys in both languages', () => {
    expect(Object.keys(designSystemResources).sort()).toEqual(['en', 'pt-BR'])
    for (const language of LANGUAGES) {
      expect(Object.keys(designSystemResources[language])).toEqual(['common'])
      expect(Object.keys(designSystemResources[language].common)).toEqual(['dateRange'])
      expect(Object.keys(designSystemResources[language].common.dateRange).sort()).toEqual([
        'apply',
        'cancel',
        'customRange',
        'fromLabel',
        'futureDateError',
        'pickRange',
        'rangeTooWideError',
        'reset',
        'toLabel',
      ])
    }
  })

  it("carries the app's text for every key and language", () => {
    for (const language of LANGUAGES) {
      expect(designSystemResources[language].common.dateRange).toEqual(APP_TEXTS[language])
    }
  })

  it('keeps the {{years}} placeholder of rangeTooWideError in both languages', () => {
    for (const language of LANGUAGES) {
      expect(designSystemResources[language].common.dateRange.rangeTooWideError).toContain(
        '{{years}}',
      )
    }
  })
})
