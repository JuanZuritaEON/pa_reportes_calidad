import { memo } from 'react';
import { paginationComponentOptions, DataTableCustomStyles, Texts } from '../../utils/constants'
import { DataTableProps } from '../../interfaces/appTypes'
import DataTable from 'react-data-table-component'
import { Alert } from '..';
import './DataTable.css'

const NoInfo = <Alert className='noInfoComp' noIcon text={Texts.NO_INFO_SEARCH} type='warning' />

const Table = ({
  columns,
  data,
  expandableComponent,
  fixedHeight = '70dvh',
  subHeader = false,
  tableRef,
  title = '',
  totalRows,
}: DataTableProps) => {

 return (
  <div className='fullWidth' ref={tableRef}>
    <DataTable
      columns={columns}
      customStyles={DataTableCustomStyles}
      data={data}
      expandableRows={!!expandableComponent}
      expandableRowsComponent={expandableComponent}
      expandOnRowClicked
      fixedHeader
      fixedHeaderScrollHeight={fixedHeight}
      highlightOnHover
      keyField={Object.values(columns[0])[0] as string}
      noDataComponent={NoInfo}
      pagination
      paginationPerPage={30}
      paginationComponentOptions={paginationComponentOptions}
      paginationTotalRows={totalRows}
      responsive
      subHeader={subHeader}
      title={title}
    />
  </div>
 )
}

export default memo(Table)