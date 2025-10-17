import { useState } from 'react'
import './App.css'
import { Link } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
  
      <Link to={'/login'} className='btn btn-warning' >Entrar</Link>
     
    </div>
  )
}

export default App