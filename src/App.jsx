import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ResumeProvider } from './context/ResumeContext'
import Home from './pages/Home'
import Builder from './pages/Builder'

export default function App() {
  return (
    <BrowserRouter>
      <ResumeProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder />} />
        </Routes>
      </ResumeProvider>
    </BrowserRouter>
  )
}
