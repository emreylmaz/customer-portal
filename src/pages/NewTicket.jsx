import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { orders } from '../data/mockData'
import { ArrowLeft, Send, Headphones } from 'lucide-react'

const categories = ['Technical Support', 'Billing', 'Shipping', 'Returns', 'Account', 'Other']
const priorities = ['low', 'medium', 'high']

export default function NewTicket() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    subject: '',
    category: 'Technical Support',
    priority: 'medium',
    orderId: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    // In a real app, this would POST to an API
    setTimeout(() => navigate('/support'), 2000)
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-20">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Headphones className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Ticket Submitted!</h2>
        <p className="text-gray-500 mt-2">
          Your support ticket has been created. Our team will respond within 24 hours.
          You&apos;ll receive a notification when we reply.
        </p>
        <Link to="/support" className="btn-primary inline-block mt-6">View Tickets</Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/support" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Support Ticket</h1>
          <p className="text-gray-500 mt-0.5">Describe your issue and we&apos;ll help you out</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject *</label>
          <input
            type="text"
            value={form.subject}
            onChange={e => handleChange('subject', e.target.value)}
            className="input-field"
            placeholder="Brief description of your issue"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category *</label>
            <select
              value={form.category}
              onChange={e => handleChange('category', e.target.value)}
              className="input-field"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Priority *</label>
            <select
              value={form.priority}
              onChange={e => handleChange('priority', e.target.value)}
              className="input-field"
            >
              {priorities.map(p => (
                <option key={p} value={p} className="capitalize">{p.charAt(0).toUpperCase() + p.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Related Order (optional)</label>
          <select
            value={form.orderId}
            onChange={e => handleChange('orderId', e.target.value)}
            className="input-field"
          >
            <option value="">None</option>
            {orders.map(order => (
              <option key={order.id} value={order.id}>
                {order.id} - ${order.total.toFixed(2)} ({order.status})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
          <textarea
            value={form.message}
            onChange={e => handleChange('message', e.target.value)}
            className="input-field min-h-[150px] resize-y"
            placeholder="Please describe your issue in detail. Include any relevant information such as error messages, steps to reproduce the issue, etc."
            rows={6}
            required
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Send className="w-4 h-4" />
            Submit Ticket
          </button>
          <Link to="/support" className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
