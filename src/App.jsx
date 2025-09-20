import { useState } from 'react'
import Assignment from './figma/Assignment'
import { Route, Routes } from 'react-router-dom'
import AddStudents from './figma/AddStudents'
import { ToastContainer } from 'react-toastify'
// npm run build

function App() {
  const [count, setCount] = useState(0)

  return (
    // <Promise/>
    //  <AsyncAwait/>
    // <DestructuringSpread/>
    // <StaticDataApi />
    // <FakeJsonUrl/>
    // <FakeProductJsonUrl/>
    // <BasicFigmaWithFakeApi/>
    // <Assignment1/>
    // <Assignment/>
    <div>
      <Routes>
        <Route path ="/" element={<Assignment/>}></Route> 
        <Route path="/home" element={<AddStudents/>}></Route>
      </Routes>
      <ToastContainer/>
    </div>
    
  )
}

export default App
