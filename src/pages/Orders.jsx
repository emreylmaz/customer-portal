import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { orders } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'
import { Search, Filter, Package, ArrowRight, Eye } from 'lucide-react'

const statusFilters = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled']

export default function Orders() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.items.some(item => item.name.toLowerCase().includes(search.toLowerCase()))
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-500 mt-1">Track and manage your orders</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Package className="w-4 h-4" />
          {orders.length} total orders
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
              placeholder="Search orders by ID or item name..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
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
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Orders list */}
      <div className="space-y-4">
        {filteredOrders.map(order => (
          <div key={order.id} className="card hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <Link to={`/orders/${order.id}`} className="text-sm font-semibold text-gray-900 hover:text-primary-600">
                      {order.id}
                    </Link>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(order.date).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}
                    {' · '}
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                    {order.items.map(i => i.name).join(', ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:text-right">
                <div>
                  <p className="text-lg font-bold text-gray-900">
                    ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                  {order.trackingNumber && (
                    <p className="text-xs text-gray-400 mt-0.5">
                      {order.trackingNumber}
                    </p>
                  )}
                </div>
                <Link to={`/orders/${order.id}`} className="btn-secondary flex items-center gap-1.5 text-sm whitespace-nowrap">
                  <Eye className="w-4 h-4" />
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="card text-center py-12">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900">No orders found</h3>
            <p className="text-gray-500 mt-1">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}
