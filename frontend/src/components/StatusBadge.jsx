/**
 * Pipeline status pill for tracker / job UI.
 *
 * Maps SavedJob.status strings to Tailwind tokens defined in index.css
 * (saved, applied, interviewing, offered, rejected).
 */

const statusStyles = {
  saved: 'bg-saved text-text-secondary',
  applied: 'bg-applied text-blue-text',
  interviewing: 'bg-interviewing text-amber-300',
  offered: 'bg-offered text-green-300',
  rejected: 'bg-rejected text-red-300'
}

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || statusStyles.saved
  const label = status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Saved'

  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${style}`}>
      {label}
    </span>
  )
}
