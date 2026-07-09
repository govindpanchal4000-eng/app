import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import UserInput from './Components/Userinput'
import Home from './Components/Home/Home'
import Abc from './Components/Abc'
import RendomUser from './Components/Rendomuser'

export default function App() {
  return (
    <div>
      <BrowserRouter>
        < Navbar/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/abcc' element={<Abc />} />
          <Route path='/rendomuser' element={<RendomUser />} />
          <Route path='/user-input' element={<UserInput />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
