import { memo } from 'react'
import { CapsuleProps } from '../../interfaces/appTypes'
import './Capsule.css'
const Capsule = (props: CapsuleProps) => {
  const {classNames = '', children} = props
  return (
    <div className={`capsuleWrap ${classNames}`}>
      {children}
    </div>
  )
}

export default memo(Capsule)