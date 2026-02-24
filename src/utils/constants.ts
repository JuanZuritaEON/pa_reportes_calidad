import { workflow } from "../assets/images"
import { getElement } from "./helpers"

export enum ContentType {
  TYPE_PDF = 'data:application/pdf;base64'
}

export enum Texts {
  BUTTON_SEARCH = 'Buscar',
  BUTTON_DOWNLOAD = 'Exportar',
  DATE_DELIVER = 'Periodo',
  DEFAULT_CONSULT_NUMBER = '000268',
  DOWNLOAD_FILE = 'Descargar reporte',
  ERROR_FILE_DOWNLOAD = 'Hubo un error al descargar tu archivo, por favor inténtalo de nuevo.',
  ERROR_SEARCH_INPUT = 'Ingresa un mínimo de 10 caracteres',
  FIELD_REQUIRED = 'Este campo es requerido',
  FIRST_TAB = 'Consulta de Reporte de Calidad',
  GRAPH_TITLE = 'Desactualizadas',
  NAME_USER = 'Lorem Ipsum Data',
  NO_CONSULTANT_INFO = 'Hubo un error al obtener la información del otorgante, por favor vuelva a cargar la página.',
  NO_INFO_SEARCH = 'Sin información para la búsqueda.',
  REPORT_SELECT = 'Seleccionar tipo',
  REPORT_TITLE = 'Reportes reportes',
  REPORT_TYPE = 'Tipo reporte',
  SEARCH_INPUT = 'Buscar reportes',
  SEARCH_RESULTS = 'Resultados de la búsqueda',
  SUBTITLE_PAGE = 'Gestiona y analiza todos los reportes de calidad de tu organización',
  TITLE_PAGE = 'Reporte de calidad'
}

export enum Services {
  GET_GRAPH = 'grafica',
  SEARCH_REPORT = 'busqueda',
  DOWNLOAD_REPORT = 'descarga'
}

export enum Palette {
  PRIMARY_COLOR = '#4463B3',
  BORDER_INPUT = '#CED4DA',
  BLUE_2_COLOR = '#E3E9F7',
  BLUE_200_COLOR = '#B5BED4',
  BLUE_400_COLOR = '#32487F',
  DARK_BLUE_1_COLOR = '#0B1A28',
  DARK_BLUE_2_COLOR = '#0B0B51',
  GREEN_500_COLOR = '#228B22',
  GREY_1_COLOR = '#CCC',
  GREY_2_COLOR = '#2B2525B3',
  GREY_4_COLOR = '#EDE6E6',
  GREY_5_COLOR = '#E9ECEF',
  GREY_300_COLOR = '#F4F3F399',
  GREY_500_COLOR = '#C1C1C1',
  GREY_700_COLOR = '#737373',
  DARK_GREY_1_COLOR = '#5E5A5A',
  RED_200_COLOR = '#FED7D7',
  RED_300_COLOR = '#FF0000',
  RED_500_COLOR = '#D80808',
  RED_600_COLOR = '#B10707',
  RED_800_COLOR = '#9B2C2C',
  YELLOW_500_COLOR = '#F1C40F',
  YELLOW_800_COLOR = '#3D2506',
  YELLOW_900_COLOR = '#1C1100',
  WHITE_COLOR = '#FFFFFF',
  BORDER_COLOR = '#80BDFF',
  AUDITED_COLOR = '#5D83EB',
  PENDING_COLOR = '#F25B83',
  ON_TIME_COLOR = '#B567E9',
  OVERDUE_COLOR = '#76AEFF',
  TOOLTIP_BG_COLOR = '#343333e6',
  BOOTSTRAP_1 = '#e2e3e5',
  BOOTSTRAP_2 = '#d6d8db',
  BOOTSTRAP_3 = '#e3e9f7',
  BOOTSTRAP_5 = '#575756',
  BOOTSTRAP_6 = '#383d41',
  TOASTY_COLOR_ERROR = '#e74c3c',
  DELIVERED_COLOR = '#407FC1',
  PENDING_AUDIT_COLOR = '#FF3333',
  REJECTED_COLOR = '#EE9E69',
}

export enum IconCtaVariant {
  DEFAULT_BLACK_24 = 'DEFAULT_BLACK_24',
  DEFAULT_GREEN_24 = 'DEFAULT_GREEN_24',
  DEFAULT_WHITE_24 = 'DEFAULT_WHITE_24',
  DEFAULT_BLACK_20 = 'DEFAULT_BLACK_20',
  DEFAULT_GREEN_20 = 'DEFAULT_GREEN_20',
  DEFAULT_WHITE_20 = 'DEFAULT_WHITE_20',
  DEFAULT_BLACK_16 = 'DEFAULT_BLACK_16',
  DEFAULT_GREEN_16 = 'DEFAULT_GREEN_16',
  DEFAULT_WHITE_16 = 'DEFAULT_WHITE_16',
  INPUT = 'INPUT',
  TABLE = 'TABLE',
  TABLE_ACTIONS = 'TABLE_ACTIONS',
}

export const paginationComponentOptions = {
  rowsPerPageText: 'Filas por página:', 
  rangeSeparatorText: 'de',
  selectAllRowsItem: false, 
  selectAllRowsItemText: 'ALL'
}

export const DataTableCustomStyles = {
  responsiveWrapper: {
		style: {
			borderRadius: '10px 10px 0px 0px',
		},
	},
  header: {
		style: {
			color: '#4463B3',
      fontSize: '1.75rem',
      fontWeight: 'bold',
      padding: '0',
      margin: '0'
		},
	},
  head: {
		style: {
			fontSize: '1rem',
      color: 'white',
      fontWeight: 'bold'
		},
	},
  subHeader: {
		style: {
      width: '100%',
      display: 'flex',
      padding: '0',
		},
	},
  headRow: {
		style: {
      backgroundColor: '#4463B3',
      borderRadius: '10px 10px 0px 0px',
		},
	},
  rows: {
    style: {
      color: '#0b1a28'
    },
  },
}

export const reportsDataColumns = [
  {
    id: 'nameReport',
    name: 'Nombre del reporte',
    selector: (row: any) => row.nameReport,
    cell: (row: any) => getElement(row.nameReport),
    sortable: true,
    grow: 4
  },
    {
    id: 'period',
    name: 'Periodo',
    selector: (row: any) => row.period,
    cell: (row: any) => getElement(row.period),
    sortable: true,
  },
    {
    id: 'quality',
    name: 'Calidad',
    selector: (row: any) => row.quality,
    cell: (row: any) => row.quality,
    sortable: true,
    center: true
  },
    {
    id: 'action',
    name: 'Acción',
    selector: (row: any) => row.action,
    cell: (row: any) => row.action,
    sortable: true,
    center: true
  },
]

export const modalComponentStyles = {
  overlay: {
    position: 'fixed',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: '99',
    background: 'rgba(0, 0, 0, 0.5)'
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.1rem',
    margin: '0',
    padding: '0',
    boxShadow: 'rgb(0 0 0 / 24%) 0 3px 8px',
    borderRadius: '.5rem',
    maxHeight: '100dvh',
    maxWidth: '100dvw',
    position: 'relative',
    inset: '0',
    border: 'none',
    overflow: 'hidden',
  },
}

export const sideBarItems = [
  { id: Texts.FIRST_TAB, src: workflow
   }
]

export const reportOptions = [{id: 'PF', desc: 'Persona Física'}, {id: 'PM', desc: 'Persona Moral'}]
