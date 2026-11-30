import About from './About'
import type PropsInterface from './utils/utils'

const Home = ({name}: PropsInterface) => {
  return (
    <div>
      <About name={name}/>
    </div>
  )
}

export default Home
