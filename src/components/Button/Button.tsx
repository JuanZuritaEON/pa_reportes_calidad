import { memo } from 'react'
import { ButtonTypes } from '../../interfaces/appTypes'
import './Button.css'

const Button = (props: ButtonTypes) => {
  const { type = 'button', variant = 'primary', size = 'md', classnames = '', children, isLink = false, link, onClickAnchor, disabled } = props
  const classes = `pa_button_wrap button_${variant} size_${size} ${disabled ? 'disabled' : ''} ${classnames}`
  
  if (isLink) return <a href={link ?? undefined } onClick={onClickAnchor} target='_blank' rel='noreferrer' className={`linkedButton ${classnames}`}>{children}</a>
  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}

export default memo(Button)