/**
 * The texts the date components read through `t('common.dateRange.*')`, in
 * the default namespace. An app that has not defined them loads each
 * language with `i18n.addResourceBundle(lng, 'translation', bundle, true)`.
 */
export const designSystemResources = {
  en: {
    common: {
      dateRange: {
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
    },
  },
  'pt-BR': {
    common: {
      dateRange: {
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
    },
  },
}
