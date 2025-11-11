import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import FormPage from './pages/FormPage.tsx'
import SummaryPage from './pages/SummaryPage.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/summary" element={<SummaryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
