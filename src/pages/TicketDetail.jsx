import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { tickets } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'
import { ArrowLeft, Send, Headphones, User, Clock, Tag, Package } from 'lucide-react'

export default function TicketDetail() {
  const { id } = useParams()
  const ticket = tickets.find(t => t.id === id)
  const [newMessage, setNewMessage] = useState('')
  const [messages, setMessages] = useState(ticket?.messages || [])

  if (!ticket) {
    return (
      <div className="text-center py-20">
        <Headphones className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-900">Ticket not found</h2>
        <p className="text-gray-500 mt-1">The ticket you&apos;re looking for doesn&apos;t exist.</p>
        <Link to="/support" className="btn-primary inline-block mt-4">Back to Support</Link>
      </div>
    )
  }

  const handleSend = (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    const msg = {
      id: messages.length + 1,
      sender: 'customer',
      name: 'Sarah Johnson',
      message: newMessage.trim(),
      timestamp: new Date().toISOString()
    }
    setMessages([...messages, msg])
    setNewMessage('')
  }

  const formatTime = (ts) => {
    const d = new Date(ts)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
      ' at ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/support" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold text-gray-900 truncate">{ticket.subject}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="text-sm text-gray-500">{ticket.id}</span>
            <StatusBadge status={ticket.status} />
            <StatusBadge status={ticket.priority} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Messages */}
        <div className="lg:col-span-3 space-y-4">
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Conversation</h2>
            <div className="space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={`flex gap-3 ${msg.sender === 'customer' ? '' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.sender === 'customer' ? 'bg-primary-100' : 'bg-emerald-100'
                  }`}>
                    {msg.sender === 'customer' ? (
                      <User className="w-4 h-4 text-primary-700" />
                    ) : (
                      <Headphones className="w-4 h-4 text-emerald-700" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">{msg.name}</span>
                      <span className="text-xs text-gray-400">{formatTime(msg.timestamp)}</span>
                    </div>
                    <div className={`mt-1 p-3 rounded-lg text-sm leading-relaxed ${
                      msg.sender === 'customer' ? 'bg-gray-50 text-gray-700' : 'bg-emerald-50 text-emerald-900'
                    }`}>
                      {msg.message}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply box */}
            {ticket.status !== 'resolved' && ticket.status !== 'closed' && (
              <form onSubmit={handleSend} className="mt-6 pt-4 border-t border-gray-200">
                <textarea
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  placeholder="Type your reply..."
                  className="input-field min-h-[100px] resize-y"
                  rows={3}
                />
                <div className="flex justify-end mt-3">
                  <button type="submit" disabled={!newMessage.trim()} className="btn-primary flex items-center gap-2 disabled:opacity-50">
                    <Send className="w-4 h-4" />
                    Send Reply
                  </button>
                </div>
              </form>
            )}

            {(ticket.status === 'resolved' || ticket.status === 'closed') && (
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">This ticket has been {ticket.status}. Need more help?</p>
                  <Link to="/support/new" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                    Open a new ticket
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Ticket Details</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Category</p>
                  <p className="text-sm font-medium text-gray-900">{ticket.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Created</p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(ticket.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Last Updated</p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(ticket.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
              {ticket.orderId && (
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Related Order</p>
                    <Link to={`/orders/${ticket.orderId}`} className="text-sm font-medium text-primary-600 hover:text-primary-700">
                      {ticket.orderId}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
