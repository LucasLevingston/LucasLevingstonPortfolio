import { FormationType, formationStatus } from '../types/FormationType'

export const formationDataBr: FormationType[] = [
  {
    title: 'Pós-graduação em Desenvolvimento Web',
    institution: 'Faculeste – Faculdade do Leste Mineiro',
    institutionKey: 'faculeste',
    startsDate: 'Outubro/2025',
    endsDate: 'Dezembro/2026',
    duration: '1 ano e 2 meses',
    currentStatus: formationStatus.COMPLETED,
    graduated: true,
  },
  {
    title: 'Graduação em Ciências da Computação',
    institution: 'Universidade Estadual da Paraíba (UEPB)',
    institutionKey: 'uepb',
    startsDate: 'Julho/2020',
    endsDate: 'Julho/2025',
    duration: '10 semestres',
    currentStatus: formationStatus.COMPLETED,
    graduated: true,
  },
  {
    title: 'Graduação em Engenharia Civil',
    institution: 'Centro Universitário de Patos (UNIFIP)',
    institutionKey: 'unifip',
    startsDate: 'Fevereiro/2020',
    endsDate: 'Julho/2020',
    duration: '1 semestre',
    currentStatus: formationStatus.DEFERRED,
    graduated: false,
  },
]

export const formationDataEn: FormationType[] = [
  {
    title: 'Postgraduate in Web Development',
    institution: 'Faculeste – Faculdade do Leste Mineiro',
    institutionKey: 'faculeste',
    startsDate: 'October/2025',
    endsDate: 'December/2026',
    duration: '1 year and 2 months',
    currentStatus: formationStatus.COMPLETED,
    graduated: true,
  },
  {
    title: 'Bachelor’s Degree in Computer Science',
    institution: 'State University of Paraíba (UEPB)',
    institutionKey: 'uepb',
    startsDate: 'July/2020',
    endsDate: 'July/2025',
    duration: '10 semesters',
    currentStatus: formationStatus.COMPLETED,
    graduated: true,
  },
  {
    title: 'Bachelor’s Degree in Civil Engineering',
    institution: 'University Center of Patos (UNIFIP)',
    institutionKey: 'unifip',
    startsDate: 'February/2020',
    endsDate: 'July/2020',
    duration: '1 semester',
    currentStatus: formationStatus.DEFERRED,
    graduated: false,
  },
]
