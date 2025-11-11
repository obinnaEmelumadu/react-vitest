import { useNavigate } from 'react-router-dom'

import { NoData } from '../components/NoData'
import { SelectionSummary } from '../components/SelectionSummary'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { clearSelection } from '../store/formSlice'

export default function SummaryPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const selection = useAppSelector((state) => state.form.selection)

  const handleEdit = () => {
    navigate('/')
  }

  const handleStartOver = () => {
    dispatch(clearSelection())
    navigate('/')
  }

  return (
    <main className="layout">
      <header>
        <p className="tag">Course Picker</p>
        <h1>Review your choices</h1>
        <p className="muted">Confirm your selections below or head back to make changes.</p>
      </header>

      <section className="panel">
        {selection ? (
          <SelectionSummary data={selection} onEdit={handleEdit} onRestart={handleStartOver} />
        ) : (
          <NoData onAction={() => navigate('/')} />
        )}
      </section>
    </main>
  )
}

