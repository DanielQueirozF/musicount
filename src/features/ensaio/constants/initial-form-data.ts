import type {
  ComparecimentoInfo,
  ComplementosInfo,
  GeneralInfo,
  MusiciansInfo,
} from "@/features/ensaio/schemas"

export const INITIAL_GENERAL: GeneralInfo = {
  localidade: "",
  eventoData: "",
  eventoHorario: "",
  tipoEvento: "ensaio-local",
  atendimentoPresidencia: "",
  atendimentoRegencia: [],
}

export const INITIAL_MUSICIANS: MusiciansInfo = {
  instrumentos: {},
  organistas: 0,
}

export const INITIAL_COMPARECIMENTO: ComparecimentoInfo = {
  ministerio: {},
  irmandade: { irmas: 0, irmaos: 0 },
}

export const INITIAL_COMPLEMENTOS: ComplementosInfo = {
  complementos: {
    hinos: [],
    coros: [],
    visitas: [],
  },
}
