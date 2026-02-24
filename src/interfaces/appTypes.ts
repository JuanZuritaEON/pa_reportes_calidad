import { ElementRef, InputHTMLAttributes, ReactNode, RefObject, SelectHTMLAttributes } from "react";
import { TableRow } from "react-data-table-component";
import { ExpandableRowsComponent } from "react-data-table-component/dist/src/DataTable/types";
import { ReactDatePickerProps } from "react-datepicker";

export type AlertTypes = {
  text: string;
  customIcon?: React.ReactNode | JSX.Element;
  className?: string;
  type: 'success' | 'warning' | 'info' | 'danger';
  noIcon?: boolean
}

export interface ButtonTypes extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
  variant?: 'primary' | 'outline-primary' | 'secondary' |'outline-secondary' | 'warning' | 'outline-warning' | 'danger' | 'outline-danger';
  size?: 'md' | 'lg' | 'sm',
  classnames?: string,
  isLink?: boolean,
  link?: string,
  onClickAnchor?: () => void
}

export type CapsuleProps = {
  classNames?: string;
  children: ReactNode;
}

export interface DataTableProps {
  alertText?: string;
  columns: TableRow[];
  data: TableRow[];
  downloadReport?: () => void;
  expandableComponent?: ExpandableRowsComponent<any>;
  fixedHeight?: string;
  reloadTable?: () => void;
  subHeader?: boolean;
  tableRef?: RefObject<ElementRef<'div'>>;
  title?: string;
  totalRows?: number;
}

export type DataTableColumns = {
  id: string;
  nameReport: string;
  period: string;
  quality: JSX.Element;
  action: JSX.Element;
}[]

export type DownloadFile = (
  params: {
    fileName: string
    blob?: Blob
    url?: string
  }
) => void

export type GraphData = {
  name: string;
  pf?: number;
  pm?:number
}

export interface Icons extends React.RefAttributes<SVGSVGElement>, AlertTypes {
  title: string;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  aria?: string;
  errorText?: string;
  inputClass?: string;
  inputWrapClass?: string;
  labelClass?: string;
  labelText?: string;
  wrapperClass?: string;
}

export interface InputDateProps extends ReactDatePickerProps {
  inputClass?: string;
  inputWrapClass?: string;
  labelClass?: string;
  labelText?: string;
  wrapperClass?: string;
}

export interface InputSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  aria?: string;
  errorText?: string;
  inputClass?: string;
  inputWrapClass?: string;
  labelClass?: string;
  labelText?: string;
  wrapperClass?: string;
  options: {
    id:string;
    desc:string;
  }[]
}

export type ModalData = {
  title: string;
  children: ReactNode;
  activeModal: {
    active: boolean;
    setActive: React.Dispatch<React.SetStateAction<boolean>>;
  };
  headerComponent?: JSX.Element;
  footerComponent?: JSX.Element;
  noHeader?: boolean;
  noFooter?: boolean;
  onAccept?: () => void;
}

export type NoDataBoxProps = {
  text?: string
  className?: string
}

export type SideBarProps = {
  date?: string;
  companyName?: string;
  nameUser: string;
  actualTab: string;
  onChange: (value: string) => void;
  items: {
    id: string;
    src: string | ReactNode;
  }[]
}

export type TypoProps = {
  typo: string | ReactNode;
  classNames?: string;
  variant?: 'normal' | 'italic' | 'bold' | 'light';
  size?: 'sm' | 'md' | 'lg';
}