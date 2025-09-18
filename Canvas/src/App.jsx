import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css'
import PageBuilder from './Pages/PageBuilder';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
          <Routes>
            <Route path="/" element={<PageBuilder />} />
          </Routes>
        </BrowserRouter>
     
    </>
  )
}

export default App
