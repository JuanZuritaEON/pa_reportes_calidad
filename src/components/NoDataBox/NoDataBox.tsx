import { memo } from 'react'
import { Wrapper } from './NoDataBox.styles'
import { NoDataBoxProps } from '../../interfaces/appTypes'

const NoDataBox = ({
  className,
  text = 'Sin información'
}: NoDataBoxProps) => {
  return (
    <Wrapper className={className}>
      {text}
    </Wrapper>
  )
}

export default memo(NoDataBox)
