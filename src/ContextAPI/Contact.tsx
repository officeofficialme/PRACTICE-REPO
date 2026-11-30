import Services from "./Services"
import type PropsInterface from './utils/utils'

const Contact = ({name} : PropsInterface) => {
  return (
    <div>
      <Services name={name}/>
    </div>
  )
}

export default Contact
