import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DtiPage01 from './pages/DtiPage01.jsx'
import DtiPage02 from './pages/DtiPage02.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/dti-page-01" element={<DtiPage01 />} />
          <Route path="/dti-page-02" element={<DtiPage02 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
