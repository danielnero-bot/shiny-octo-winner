import './index.css'
import Login from './pages/login'
import { Route, Routes } from 'react-router'
import Signup from './pages/Signup'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

    </>
  )
}

export default App