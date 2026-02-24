import { toast } from 'react-toastify'
import { isNil } from 'lodash'
import CryptoJS from 'crypto-js'
import { DownloadFile } from '../interfaces/appTypes'
import axios from 'axios';

const signRequestByKey = (request: any) => {
  const key  = CryptoJS.enc.Latin1.parse('k_7u?q=4)Sp#y2Q?')
  const iv   = CryptoJS.enc.Latin1.parse('k_7u?q=4)Sp#y2Q?')
  const encrypted = CryptoJS.AES.encrypt(request, key, {
    iv:iv,
    mode:CryptoJS.mode.CBC,
    padding:CryptoJS.pad.ZeroPadding
  })
  return encrypted.toString()
}
export const AxiosInstance = axios.create({
  baseURL: window.Liferay ? `${window.origin}/group/cargas-calidad/` : 'http://desarrollo:7007/cargaBaseDatosCalidad/',
  headers: {
    "Content-Type": "application/json",
  },
})
AxiosInstance.interceptors.request.use(config => {
  config.headers.signature = signRequestByKey(JSON.stringify(config.data))
  return config
})
export const dateTransform = (date: Date) => {
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  const plusMonth = month + 1
  const formattedDate = `${year}-${plusMonth < 10 ? '0'+plusMonth : plusMonth}-${day < 10 ? '0'+day : day}`;
  return formattedDate;
}
const convertToMonth = (value: string) => {
  let letra;
  const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  const numberMonth = parseInt(value);
  if(numberMonth >= 1  && numberMonth <= 12 ) {
    letra = months[numberMonth - 1];
  };
  return letra;
}
export const dateNumberTransform = (date: string) => {
  if (date.length > 7) return date
  const [month, year] = date.split('/')
  const explicitMonth = convertToMonth(month)
  const validDate = `${explicitMonth} ${year}`
  return validDate
}
export const getInitials = (userName: string) => {
  if(userName === '') return 'LI';
  const [name, ...rest] = userName.split(/\s+/)
  const firstName = name.slice(0, 1)
  const lastName = rest[rest.length - 1]?.slice(0,1) || ''
  return `${firstName}${lastName}`.toUpperCase().trim()
}
export const assignPeriodDate = (dates: {fechaInicio: string, fechaFin?: string}, explicitDate?: boolean) => {
  const { fechaInicio, fechaFin } = dates
  if (fechaInicio) {
    const init = fechaInicio.split('-');
    const initialMonth = convertToMonth(init[1]);
    if (fechaFin) {
      const fin = fechaFin.split('-');
      const finalMonth = convertToMonth(fin[1]);
      if (explicitDate) return `${init[2]} de ${initialMonth} de ${init[0]} Al ${fin[2]} de ${finalMonth} de ${fin[0]}`
      return `${initialMonth}/${init[0]} - ${finalMonth}/${fin[0]}`
    }
    if (explicitDate) return `${init[2]} de ${initialMonth} de ${init[0]}`
    return `${initialMonth} ${init[0]}`
  } else return `- - - - -`
}
export const validateActualDate = (date: Date) => {
  const actualDate = new Date()
  const { day: actualDay, month: actualMonth, year: actualYear } = {
    year: actualDate.getFullYear(),
    month: actualDate.getMonth() + 1,
    day: actualDate.getDate()
  }
  const { day, month, year } = {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate()
  }
  let toModified = new Date(date)
  const isToday = year === actualYear && month === actualMonth && day === actualDay
  if (isToday && actualDay !== 1) toModified.setDate(day - 1)
  else { toModified = new Date(year, month - 1, 0) }
  return {
    isExactToday: isToday,
    date: isToday ? toModified : date
  }
}
export const sendToastMessage = ({
  position = "top-right",
  message,
  type,
  theme = 'colored',
  hideProgressBar = true,
  closeButton = true,
  closeOnClick = true,
  closeTimer,
  progress,
  optionalComponent,
  icon,
}: {
  position?: 'top-right' | 'top-center' | 'top-left' | 'bottom-right' | 'bottom-center' | 'bottom-left';
  message?: string;
  type: 'error' | 'success' | 'warning' | 'info';
  theme?: 'colored' | 'light' | 'dark'
  hideProgressBar?: boolean
  closeButton?: boolean
  closeOnClick?: boolean
  closeTimer?: number;
  progress?: number;
  optionalComponent?: JSX.Element;
  icon?: JSX.Element
}) => {
  let responseMessage = optionalComponent ?? message
  return toast[type](responseMessage, {
    position,
    autoClose: closeTimer ?? false,
    hideProgressBar: hideProgressBar,
    closeButton: closeButton,
    closeOnClick: closeOnClick,
    pauseOnHover: false,
    draggable: false,
    progress,
    theme,
    icon
  })
}
export const sendAppError = (e: unknown) => {
  let error
  if (typeof e === "string") {
      error = e
  } else if (e instanceof Error) {
      error = e.message
  }
  return sendToastMessage({ type: 'error', message: error })
}
export const downloadFile: DownloadFile = ({
  blob,
  fileName,
  url = null,
}) => {
  let href = url

  if (!isNil(blob)) href = URL.createObjectURL(blob)
  
  if (isNil(href)) return
  
  const link = document.createElement('a')

  link.href = href
  link.download = fileName

  document.body.appendChild(link)

  link.click()

  document.body.removeChild(link)

  URL.revokeObjectURL(href)
}
export const formatDate = (date = new Date()) => date.toISOString().split('T')[0];
export const formatNumber = new Intl.NumberFormat('en-US')
export const getElement = (text: string) => <div title={text}>{text}</div>
export const getBrowser = () => {
  const userAgent = navigator.userAgent;

  let browserName = "Unknown";

  if (userAgent.includes("Firefox")) {
    browserName = "Firefox";
  } else if (userAgent.includes("Chrome") && !userAgent.includes("Edg") && !userAgent.includes("OPR")) {
    // Exclude Edge (Edg) and Opera (OPR) which also contain "Chrome" in their UA
    browserName = "Chrome";
  } else if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) {
    // Exclude Chrome which also contains "Safari" in its UA
    browserName = "Safari";
  } else if (userAgent.includes("Edg")) {
    browserName = "Edge";
  } else if (userAgent.includes("OPR")) {
    browserName = "Opera";
  } else if (userAgent.includes("MSIE") || userAgent.includes("Trident")) {
    browserName = "Internet Explorer";
  }
 return browserName;
}