import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Layout from './Component/Layout';   
import Home from './Component/Home'
import About from './Component/About'
import Contacts from './Component/Contacts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        {/* Layout Route */}
        <Route path="/" element={<Layout />}>
          {/* Child routes */}
          <Route path='' element={<Home />} />   { /*index = default for "/" default starting points*/}
          <Route path='home' element={<Home />} />  
          <Route path="about" element={<About />} />
          <Route path="contacts" element={<Contacts />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
