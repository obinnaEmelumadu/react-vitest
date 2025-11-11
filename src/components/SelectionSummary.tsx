import { classOptions } from '../data/courseOptions'
import type { SelectionFormValues } from '../types/selection'

type SelectionSummaryProps = {
  data: SelectionFormValues
  onEdit: () => void
  onRestart: () => void
  isLoading?: boolean
  errorMessage?: string
}

export function SelectionSummary({
  data,
  onEdit,
  onRestart,
  isLoading = false,
  errorMessage,
}: SelectionSummaryProps) {
  if (isLoading) {
    return (
      <div className="summary" role="status" aria-live="polite">
        <h2>Summary</h2>
        <p className="muted">Loading the latest selection...</p>
      </div>
    )
  }

  if (errorMessage) {
    return (
      <div className="summary" role="alert">
        <h2>Summary</h2>
        <p className="muted">{errorMessage}</p>
        <div className="actions">
          <button type="button" onClick={onRestart}>
            Try Again
          </button>
        </div>
      </div>
    )
  }

  const isInvalidSelection =
    !data.studentName.trim() || !data.classId.trim() || !data.subject.trim()

  if (isInvalidSelection) {
    return (
      <div className="summary" role="alert">
        <h2>Summary</h2>
        <p className="muted">
          Selection details are incomplete. Please update the form to review your summary.
        </p>

        <div className="actions">
          <button type="button" onClick={onRestart}>
            Start Over
          </button>
        </div>
      </div>
    )
  }

  const classLabel = classOptions.find((option) => option.value === data.classId)?.label ?? '--'

  return (
    <div className="summary">
      <h2>Summary</h2>
      <p className="muted">
        Great! Here is a quick recap of the information you just shared.
      </p>

      <dl>
        <div>
          <dt>Name</dt>
          <dd>{data.studentName}</dd>
        </div>
        <div>
          <dt>Class</dt>
          <dd>{classLabel}</dd>
        </div>
        <div>
          <dt>Subject</dt>
          <dd>{data.subject}</dd>
        </div>
      </dl>

      <div className="actions">
        <button type="button" className="ghost" onClick={onEdit}>
          Edit Selection
        </button>
        <button type="button" onClick={onRestart}>
          Start Over
        </button>
      </div>
    </div>
  )
}
