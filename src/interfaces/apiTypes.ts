import { AxiosInstance } from "axios"

export type Params = {
  axiosInstance: AxiosInstance
  url: string
  body?: any
  type?: string
  handleFinally?: () => void
}

export type ErrorType = {
  codigo: string
  mensaje: string
  data: any[]
}

export type UseAxios = (
  params: Params
) => {
  data: any
  error: ErrorType
  loading: boolean
}

export type LazyFetch = (params: Params) => void

export type UseLazyAxios = () => [
  fetch: LazyFetch,
  data: {
    data: any
    error: ErrorType
    loading: boolean
  }
]