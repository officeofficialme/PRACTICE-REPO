import Contact from "./Contact"
import type PropsInterface from './utils/utils'

const About = ({name}: PropsInterface) => {
  return (
    <div>
      <Contact name={name}/>
    </div>
  )
}

export default About
