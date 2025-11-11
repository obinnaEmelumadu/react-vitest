type NoDataProps = {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export function NoData({
  title = 'No data available',
  description = 'There is no selection stored yet. Complete the form to see your summary here.',
  actionLabel = 'Go to form',
  onAction,
}: NoDataProps) {
  return (
    <div className="summary">
      <h2>{title}</h2>
      <p className="muted">{description}</p>

      {onAction && (
        <div className="actions">
          <button type="button" onClick={onAction}>
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  )
}

