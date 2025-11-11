import { classOptions } from '../data/courseOptions'
import type { SelectionFormValues } from '../types/selection'

type SelectionSummaryProps = {
  data: SelectionFormValues
  onEdit: () => void
  onRestart: () => void
}

export function SelectionSummary({ data, onEdit, onRestart }: SelectionSummaryProps) {
  const classLabel = classOptions.find((option) => option.value === data.classId)?.label ?? '—'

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

