import es from 'date-fns/locale/es'
import { memo } from 'react'
import DatePicker, {registerLocale} from "react-datepicker"
import { InputDateProps } from '../../interfaces/appTypes'
import { Capsule } from '..'
import '../Input/Input.css'
import "./InputDate.css"
registerLocale("es", es)

const InputDate = (props: InputDateProps) => {
  const {
    children,
    dateFormat = "dd/MM/yy",
    inputClass = '',
    inputWrapClass = '',
    labelClass = '',
    labelText,
    maxDate = new Date(),
    wrapperClass = '',
    ...rest
  } = props
  return (
    <Capsule classNames={`pa_content_wrap ${wrapperClass}`}>
      <label className={`pa_input_label ${labelClass}`}>
        {labelText}
      </label>
      <Capsule classNames={`pa_input_field ${inputWrapClass}`}>
        <DatePicker
          calendarClassName="customCard"
          className={`pa_input_class ${inputClass} inputDateCapitalize`}
          locale="es"
          dateFormat={dateFormat}
          maxDate={maxDate}
          onKeyDown={(e) => e.preventDefault()}
          {...rest}
        />
        {children}
      </Capsule>
    </Capsule>
  )
}

export default memo(InputDate)
