type NoDataProps = {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  isLoading?: boolean
  errorMessage?: string
}

export function NoData({
  title = 'No data available',
  description = 'There is no selection stored yet. Complete the form to see your summary here.',
  actionLabel = 'Go to form',
  onAction,
  isLoading = false,
  errorMessage,
}: NoDataProps) {
  const safeTitle = title?.trim() ? title : 'No data available'
  const safeDescription =
    description?.trim() || 'There is no selection stored yet. Complete the form to see your summary here.'
  const safeActionLabel = actionLabel?.trim() || 'Go to form'

  if (isLoading) {
    return (
      <div className="summary" role="status" aria-live="polite">
        <h2>{safeTitle}</h2>
        <p className="muted">Loading content...</p>
      </div>
    )
  }

  if (errorMessage) {
    return (
      <div className="summary" role="alert">
        <h2>{safeTitle}</h2>
        <p className="muted">{errorMessage}</p>
        {onAction && (
          <div className="actions">
            <button type="button" onClick={onAction}>
              {safeActionLabel}
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="summary">
      <h2>{safeTitle}</h2>
      <p className="muted">{safeDescription}</p>

      {onAction && (
        <div className="actions">
          <button type="button" onClick={onAction}>
            {safeActionLabel}
          </button>
        </div>
      )}
    </div>
  )
}
