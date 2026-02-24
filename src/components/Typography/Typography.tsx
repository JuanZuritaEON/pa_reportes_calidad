import { memo } from 'react'
import { TypoProps } from '../../interfaces/appTypes'
import './Typography.css'

const Typography = ({
  typo,
  classNames = '',
  variant = 'normal',
  size = 'md',
}: TypoProps) => <span className={`${classNames} typoContent type_${variant} ${size}`}>{typo}</span>

export default memo(Typography)
