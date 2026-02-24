import { memo } from 'react'
import { blue_arrow, grey_arrow } from '../../assets/images'
import { SideBarProps } from '../../interfaces/appTypes'
import { getInitials } from '../../utils'
import { Typography } from '..'
import './SideBar.css'

const Sidebar = (props: SideBarProps) => {
  const {
    actualTab,
    companyName,
    date,
    items,
    nameUser,
    onChange
  } = props
  return (
    <aside className="sidebarContent">
      <div className="userDataInfo">
        <Typography typo={getInitials(nameUser)} size='sm'/>
        <Typography typo={<>Consultor: <b>{nameUser}</b></>} size='sm'/>
        {companyName ? <Typography typo={<>Razón social: <b>{companyName}</b></>} size='sm'/>:null}
        {date ? <Typography typo={<>Fecha de consulta: <b>{date}</b></>} size='sm'/>:null}
      </div>
      <ul>
        {
          items.map((item, index) => (
            <li key={index + 1} className={`sideTab ${actualTab === item.id ? 'activeSideTab' : ''}`}>
              <button type='button' className='sideTabButton' onClick={() => onChange(item.id)}>
                {typeof item.src === 'string' ? <img src={item.src} width={40} height={40} alt="sideTab_icon"/> : item.src}
                <Typography typo={item.id} />
                <img src={actualTab === item.id ? blue_arrow : grey_arrow } alt="arrow_interactive" />
              </button>
            </li>
          ))
        }
      </ul>
    </aside>
  )
}

export default memo(Sidebar)