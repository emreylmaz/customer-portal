const statusConfig = {
  // Order statuses
  pending: { label: 'Pending', classes: 'bg-yellow-100 text-yellow-800' },
  processing: { label: 'Processing', classes: 'bg-blue-100 text-blue-800' },
  shipped: { label: 'Shipped', classes: 'bg-purple-100 text-purple-800' },
  delivered: { label: 'Delivered', classes: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', classes: 'bg-red-100 text-red-800' },
  // Ticket statuses
  open: { label: 'Open', classes: 'bg-orange-100 text-orange-800' },
  in_progress: { label: 'In Progress', classes: 'bg-blue-100 text-blue-800' },
  resolved: { label: 'Resolved', classes: 'bg-green-100 text-green-800' },
  closed: { label: 'Closed', classes: 'bg-gray-100 text-gray-800' },
  // Priority
  low: { label: 'Low', classes: 'bg-gray-100 text-gray-700' },
  medium: { label: 'Medium', classes: 'bg-yellow-100 text-yellow-700' },
  high: { label: 'High', classes: 'bg-red-100 text-red-700' },
  urgent: { label: 'Urgent', classes: 'bg-red-200 text-red-800' },
}

export default function StatusBadge({ status, className = '' }) {
  const config = statusConfig[status] || { label: status, classes: 'bg-gray-100 text-gray-800' }

  return (
    <span className={`badge ${config.classes} ${className}`}>
      {config.label}
    </span>
  )
}
