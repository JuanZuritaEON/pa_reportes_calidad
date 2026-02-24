import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Button, Capsule, DataTable, Dropdown, Graph, Input, InputDate, Loader, Modal, NoDataBox, Sidebar, Typography } from '../components'
import { assignPeriodDate, AxiosInstance, ContentType, dateNumberTransform, dateTransform, downloadFile, reportOptions, reportsDataColumns, sendAppError, Services, sideBarItems, Texts } from '../utils'
import { CalendarIcon, MagnifyingGlassIcon, FolderArrowDownIcon, XMarkIcon } from '@heroicons/react/16/solid'
import { isEmpty } from 'lodash'
import { DataTableColumns, GraphData } from '../interfaces/appTypes'

const MainContainer = (props: {
  dataUser: {
    data: {
      nameUser: string;
      numOtorgante: string;
      token: string;
      userId: number;
    }
  }
}) => {
  const {
    dataUser: {
      data: {
        nameUser,
        numOtorgante
      }
    }
  } = props
  const limitedDate = new Date()
  const tableRef = useRef<HTMLDivElement>(null)
  limitedDate.setFullYear(limitedDate.getFullYear() - 1)
  const [actualTab, setActualTab] = useState<string>(Texts.FIRST_TAB)
  const [activeModal, setActiveModal] = useState(false)
  const [modalTitle, setModalTitle] = useState('')
  const [fileReport, setFileReport] = useState({ name:'', data: '' })
  const [loadingReport, setLoadingReport] = useState(false)
  const [companyName, setCompanyName] = useState<string>('')
  const [graphData, setGraphData] = useState<GraphData | []>([])
  const [noSearch, setNoSearch] = useState<boolean>(true)
  const [searchValue, setSearchValue] = useState<string>('')
  //const [errorSearch, setErrorSearch] = useState<string>('')
  const [firstDate, setFirstDate] = useState<null|Date>(null)
  const [reportType, setReportType] = useState<string>('')
  const [stablishType, setStablishType] = useState<string>('')
  const [firstLoad, setFirstLoad] = useState<boolean>(false)
  const [tableData, setTableData] = useState<DataTableColumns | []>([])
  const [filterData, setFilterData] = useState<DataTableColumns | []>([])
  const [isLoadingTable, setIsLoadingTable] = useState<boolean>(false)
  const [serviceError, setServiceError] = useState<boolean>(false)

  const handleFirstDate = (date: Date) => setFirstDate(date)
  const handleChangeTab = (newTab: string) => setActualTab(newTab)
  const handleDownloadReport = async (id: string) => {
    try {
      setActiveModal(true)
      setLoadingReport(true)
      setFileReport({ name:'', data: '' })
      setModalTitle('')
      const {data}: {
        data: {
          archivoBase64: string;
          nombre: string;
        }
      } = await AxiosInstance.post(Services.DOWNLOAD_REPORT, {lote: id}).then(res => res.data)
      setModalTitle(`${data.nombre}`)
      setFileReport({ name: `${data.nombre}.pdf`, data: `${ContentType.TYPE_PDF},${data.archivoBase64}` })
    } catch (error) {
      sendAppError(error)
    } finally { setLoadingReport(false) }
  }
  const handleSearch = useCallback(async (type?: string) => {
      try {
        if (!reportType) return
        setIsLoadingTable(true)
        setNoSearch(false)
        const payload = {
          numeroOtorgante: numOtorgante,
          tipoEntrega: type ?? reportType
        }
        const data: {
          reportes: {lote: string; nombre: string; periodoCorte: string; calidad: string;}[]
        } = await AxiosInstance.post(Services.SEARCH_REPORT, payload).then(res => res.data.data)
        setTableData(() => {
          const values = data.reportes.map(value => ({
            id: value.lote,
            nameReport: value.nombre.includes('.pdf') ? value.nombre : value.nombre +'.pdf',
            period: dateNumberTransform(value.periodoCorte),
            quality: <Typography typo={`${value.calidad}%`} size='sm' variant='bold' />,
            action: <Button
            onClick={() => handleDownloadReport(value.lote)}
            classnames={`pa_button_review`}
            variant='outline-primary'
            size='sm'
            title={Texts.DOWNLOAD_FILE}>
              <Typography typo={Texts.BUTTON_DOWNLOAD} size='sm' variant='light' />
            </Button>,
          }))
          return values
        })
      } catch (error) {
        setNoSearch(true)
        sendAppError(error)
        setIsLoadingTable(false)
      }
  },[numOtorgante, reportType])
  const renderTable = () => {
    if (isLoadingTable) return <Loader wrapperClass='pa_loader_wrap' tableRef={tableRef} />
    return (
      <>
        <Typography typo={Texts.SEARCH_RESULTS} classNames='pa_table_title' />
        <Capsule classNames='pa_inputs_wrapper'>
          <Input
            labelText={'Nombre'}
            inputWrapClass='pa_input_review pa_inputs_formatter'
            inputClass='pa_input_setter'
            placeholder={Texts.SEARCH_INPUT}
            onKeyDown={(e) => {
              const regex = /^[a-zA-Z0-9 ._-]+$/
              if (!regex.test(e.key)) return e.preventDefault()
            }}
            onChange={(e) => {
/*               if (e.target.value.length === 0) {
                setSearchValue('')
                return setErrorSearch('')
              } */
              setSearchValue(e.target.value.toUpperCase())
/*               if (e.target.value.length < 10) return setErrorSearch(Texts.ERROR_SEARCH_INPUT)
              else setErrorSearch('') */
            }}>
            <MagnifyingGlassIcon title={'Filtro Nombre'} className='pa_icons_format pa_icons_svgfill' />
          </Input>
          <InputDate
            inputWrapClass='pa_inputs_formatter'
            labelText={Texts.DATE_DELIVER}
            placeholderText='----/--'
            dateFormat="MMMM/yyyy"
            showMonthYearPicker
            maxDate={new Date()}
            minDate={limitedDate}
            selected={firstDate}
            onChange={handleFirstDate}
            disabled={false}
          >
            <XMarkIcon
              onClick={() => setFirstDate(null)}
              title={'Limpiar Campo'}
              className='pa_icons_format pa_icons_svgfill pa_icon_background'
            />
            <CalendarIcon title={'Filtro Periodo'} className='pa_icons_format pa_icons_svgfill' />
          </InputDate>
        </Capsule>
        <DataTable
          columns={reportsDataColumns}
          data={filterData}
          tableRef={tableRef}
          totalRows={filterData.length}
        />
      </>
    )
  }

  useEffect(() => {
    if (stablishType !== '3') return
    if (tableRef.current) {tableRef.current.scrollIntoView({ behavior: 'smooth' })}
  }, [isLoadingTable, stablishType])
  useEffect(() => { if (stablishType !== '3') handleSearch() }, [stablishType, handleSearch])
  useEffect(() => {
    let filterData = tableData
    if (searchValue) filterData = filterData.filter(({nameReport}) => (nameReport.toLowerCase().includes(searchValue.toLowerCase())))
    if (firstDate) filterData = filterData.filter(({period}) => period === assignPeriodDate({fechaInicio: dateTransform(firstDate)}))
    setFilterData(filterData)
  return () => setIsLoadingTable(false)
  }, [searchValue, firstDate, tableData])
  useEffect(() => {
    const handleInitialRequest = async () => {
      try {
        setFirstLoad(true)
        const data: {
          desactualizadas: { periodo: string, pf?: number,pm?:number }[],
          razonSocial: string,
          tipoEntrega: number,
        } = await AxiosInstance.post(Services.GET_GRAPH, {numeroOtorgante: numOtorgante }).then(res => res.data.data)
        setGraphData(() => {
          const values = data.desactualizadas.map((value) => ({
            name: value.periodo.slice(0, 3).concat('/', value.periodo.slice(-2)),
            ...value
          }))
          return values
        })
        setCompanyName(data.razonSocial)
        setReportType(() => {
          const type = data.tipoEntrega.toString()
          if (type === '1') return 'PF'
          if (type === '2') return 'PM'
          return ''
        })
        setStablishType(data.tipoEntrega.toString())
      } catch (error) {
        setServiceError(true)
        sendAppError(error)
      } finally { setFirstLoad(false) }
    }
    handleInitialRequest()
  }, [numOtorgante])

  if (serviceError) return <NoDataBox text={Texts.NO_CONSULTANT_INFO} />
  if (firstLoad) return <Loader wrapperClass='pa_loader_wrap' width={150} height={150} />
  return (
    <>
      <main className='pa_container_main'>
        <section className='pa_container_body'>
          <Sidebar
            actualTab={actualTab}
            companyName={companyName}
            items={sideBarItems}
            nameUser={nameUser}
            onChange={handleChangeTab}
          />
          <Capsule>
            <Capsule classNames='pa_content_marker'>
              <Typography typo={actualTab} size='lg' classNames='pa_title_wrap'/>
              <Typography typo={`${companyName} - ${numOtorgante}`} classNames='pa_title_typo'/>
              <Typography typo={Texts.SUBTITLE_PAGE} size='sm' classNames='pa_subtitle_typo' />
              <Graph data={graphData} name={Texts.GRAPH_TITLE} personType={stablishType} />
            </Capsule>
            <Capsule classNames='pa_content_marker'>
              <Capsule classNames='pa_inputs_wrapper'>
                <Dropdown
                  onChange={(e) => setReportType(e.target.value) }
                  inputWrapClass='pa_inputs_formatter'
                  labelText={Texts.REPORT_TYPE}
                  placeholder={Texts.REPORT_SELECT}
                  options={reportOptions}
                  value={reportType}
                  disabled={stablishType !== '3'}
                />
                {stablishType === '3' && <Button
                  disabled={!reportType}
                  onClick={() => handleSearch()}
                  classnames='pa_button_review'
                  variant='outline-primary'>
                    <MagnifyingGlassIcon title={Texts.BUTTON_SEARCH} className='pa_icons_format' />
                    {Texts.BUTTON_SEARCH}
                </Button>}
              </Capsule>
            </Capsule>
            {noSearch ? null : (
              <Capsule classNames='pa_content_marker'>
                {renderTable()}
              </Capsule>
            )}
          </Capsule>
        </section>
      </main>
      <Modal
        activeModal={{ active: activeModal, setActive: setActiveModal }}
        title={modalTitle}
        noFooter
      >
        {
          loadingReport ? <Loader wrapperClass='pa_loader_wrap' width={120} height={120} /> :
          <>
            {isEmpty(fileReport.data) ? <Alert text={Texts.ERROR_FILE_DOWNLOAD} type='danger' className='pa_alert_fileError' /> : (
            <Button
              type='button'
              variant='primary'
              classnames='pa_download_modal'
              onClick={() => downloadFile({fileName:fileReport.name,url:fileReport.data})}
            >
              <FolderArrowDownIcon />
              <Typography typo={fileReport.name} />
            </Button>
            )
            }
          </>
        }
      </Modal>
    </>
  )
}

export default memo(MainContainer)