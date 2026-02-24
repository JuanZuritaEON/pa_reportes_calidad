import { memo } from 'react'
import { Capsule } from '..'
import { InputProps } from '../../interfaces/appTypes'
import './Input.css'

const Input = (props: InputProps) => {
  const {
    aria,
    children,
    disabled,
    errorText,
    id,
    inputClass = '',
    inputWrapClass = '',
    labelClass = '',
    labelText,
    onChange,
    placeholder,
    title,
    value,
    wrapperClass = '',
    ...rest
  } = props
  return (
    <Capsule classNames={`pa_content_wrap ${wrapperClass}`}>
      <label className={`pa_input_label ${labelClass}`}>
        {labelText}
      </label>
      <Capsule classNames={`pa_input_field ${inputWrapClass}`}>
        <input
          autoComplete="off"
          aria-describedby={aria ?? labelText}
          className={`pa_input_class ${inputClass}`}
          disabled={disabled}
          id={id}
          onChange={onChange}
          placeholder={placeholder}
          title={disabled ? title : undefined}
          value={value}
          {...rest}
        />
        {children}
        {errorText ? <span className="pa_input_errorText">{errorText}</span> : null}
      </Capsule>
    </Capsule>
  )
}

export default memo(Input)