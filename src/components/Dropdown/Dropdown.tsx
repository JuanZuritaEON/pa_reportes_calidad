import { memo } from 'react'
import { Capsule } from '..'
import { InputSelectProps } from '../../interfaces/appTypes'
import '../Input/Input.css'
import './Dropdown.css'
import { isEmpty } from 'lodash'

const Dropdown = (props: InputSelectProps) => {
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
    options,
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
        <select
          aria-describedby={aria ?? labelText}
          autoComplete="off"
          className={`pa_input_class selectField ${inputClass}`}
          disabled={disabled}
          id={id}
          onChange={onChange}
          placeholder={placeholder}
          title={title}
          value={value}
          {...rest}
        >
          {isEmpty(value) && <option title='' value=''>{placeholder}</option>}
          {options.map((option, index) => (
            <option title={option.desc} key={index + 1} value={option.id}>{option.desc}</option>
          ))}
        </select>
        {children}
        {errorText ? <span className="pa_selectInput_errorText">{errorText}</span> : null}
      </Capsule>
    </Capsule>
  )
}

export default memo(Dropdown)