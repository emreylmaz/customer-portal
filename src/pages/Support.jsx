import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { tickets } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'
import { Search, Plus, Headphones, MessageCircle, Clock, ArrowRight } from 'lucide-react'

const statusFilters = ['all', 'open', 'in_progress', 'resolved']

export default function Support() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const matchesSearch = ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
        ticket.id.toLowerCase().includes(search.toLowerCase()) ||
        ticket.category.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  const openCount = tickets.filter(t => t.status === 'open').length
  const inProgressCount = tickets.filter(t => t.status === 'in_progress').length
  const resolvedCount = tickets.filter(t => t.status === 'resolved').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
          <p className="text-gray-500 mt-1">Manage your support requests</p>
        </div>
        <Link to="/support/new" className="btn-primary flex items-center gap-2 self-start">
          <Plus className="w-4 h-4" />
          New Ticket
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-2xl font-bold text-orange-600">{openCount}</p>
          <p className="text-xs text-gray-500 mt-1">Open</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-blue-600">{inProgressCount}</p>
          <p className="text-xs text-gray-500 mt-1">In Progress</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-green-600">{resolvedCount}</p>
          <p className="text-xs text-gray-500 mt-1">Resolved</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tickets by subject, ID, or category..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {statusFilters.map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
                  statusFilter === status
                    ? 'bg-primary-100 text-primary-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tickets */}
      <div className="space-y-3">
        {filteredTickets.map(ticket => (
          <Link key={ticket.id} to={`/support/${ticket.id}`} className="card block hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  ticket.status === 'open' ? 'bg-orange-50' :
                  ticket.status === 'in_progress' ? 'bg-blue-50' : 'bg-green-50'
                }`}>
                  <Headphones className={`w-5 h-5 ${
                    ticket.status === 'open' ? 'text-orange-600' :
                    ticket.status === 'in_progress' ? 'text-blue-600' : 'text-green-600'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{ticket.subject}</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    <span className="text-xs text-gray-500">{ticket.id}</span>
                    <span className="text-xs text-gray-300">·</span>
                    <span className="text-xs text-gray-500">{ticket.category}</span>
                    <span className="text-xs text-gray-300">·</span>
                    <StatusBadge status={ticket.status} />
                    <StatusBadge status={ticket.priority} />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:text-right">
                <div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <MessageCircle className="w-3 h-3" />
                    {ticket.messages.length} messages
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                    <Clock className="w-3 h-3" />
                    Updated {new Date(ticket.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
          </Link>
        ))}

        {filteredTickets.length === 0 && (
          <div className="card text-center py-12">
            <Headphones className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900">No tickets found</h3>
            <p className="text-gray-500 mt-1">Try adjusting your search or filter, or create a new ticket</p>
            <Link to="/support/new" className="btn-primary inline-flex items-center gap-2 mt-4">
              <Plus className="w-4 h-4" />
              Create Ticket
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
