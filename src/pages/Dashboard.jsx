import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { orders, tickets, activities } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'
import {
  Package, Truck, CheckCircle, Clock, Headphones,
  ArrowRight, TrendingUp, DollarSign, ShoppingBag, MessageCircle,
  Ticket as TicketIcon, CreditCard, AlertCircle
} from 'lucide-react'

const iconMap = {
  'package': Package,
  'truck': Truck,
  'check-circle': CheckCircle,
  'message-circle': MessageCircle,
  'ticket': TicketIcon,
  'credit-card': CreditCard,
}

const colorMap = {
  blue: 'text-blue-600 bg-blue-50',
  green: 'text-green-600 bg-green-50',
  purple: 'text-purple-600 bg-purple-50',
  emerald: 'text-emerald-600 bg-emerald-50',
  gray: 'text-gray-600 bg-gray-50',
  amber: 'text-amber-600 bg-amber-50',
}

export default function Dashboard() {
  const { user } = useAuth()

  const activeOrders = orders.filter(o => !['delivered', 'cancelled'].includes(o.status)).length
  const totalSpent = orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0)
  const openTickets = tickets.filter(t => !['resolved', 'closed'].includes(t.status)).length
  const recentOrders = orders.slice(0, 4)

  const stats = [
    {
      label: 'Active Orders',
      value: activeOrders,
      icon: ShoppingBag,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      change: '+2 this month'
    },
    {
      label: 'Total Spent',
      value: `$${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      change: '+12% vs last month'
    },
    {
      label: 'Open Tickets',
      value: openTickets,
      icon: Headphones,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      change: '1 awaiting reply'
    },
    {
      label: 'Total Orders',
      value: orders.length,
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      change: 'Since Mar 2024'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-500 mt-1">Here&apos;s what&apos;s happening with your account today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
            <Link to="/orders" className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 pb-3 uppercase tracking-wider">Order</th>
                  <th className="text-left text-xs font-medium text-gray-500 pb-3 uppercase tracking-wider">Date</th>
                  <th className="text-left text-xs font-medium text-gray-500 pb-3 uppercase tracking-wider">Status</th>
                  <th className="text-right text-xs font-medium text-gray-500 pb-3 uppercase tracking-wider">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="py-3">
                      <Link to={`/orders/${order.id}`} className="text-sm font-medium text-primary-600 hover:text-primary-700">
                        {order.id}
                      </Link>
                    </td>
                    <td className="py-3 text-sm text-gray-600">
                      {new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="py-3 text-sm font-medium text-gray-900 text-right">
                      ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {activities.slice(0, 6).map(activity => {
              const Icon = iconMap[activity.icon] || Package
              const colorClass = colorMap[activity.color] || colorMap.blue
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700">{activity.message}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions + Open Tickets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/orders" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-colors group">
              <Package className="w-5 h-5 text-gray-400 group-hover:text-primary-600" />
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">Track Order</span>
            </Link>
            <Link to="/support/new" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-colors group">
              <Headphones className="w-5 h-5 text-gray-400 group-hover:text-primary-600" />
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">New Ticket</span>
            </Link>
            <Link to="/profile" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-colors group">
              <CreditCard className="w-5 h-5 text-gray-400 group-hover:text-primary-600" />
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">Billing Info</span>
            </Link>
            <Link to="/support" className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-colors group">
              <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-primary-600" />
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">View Tickets</span>
            </Link>
          </div>
        </div>

        {/* Open Tickets */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Open Tickets</h2>
            <Link to="/support" className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {tickets.filter(t => !['resolved', 'closed'].includes(t.status)).map(ticket => (
              <Link key={ticket.id} to={`/support/${ticket.id}`} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${ticket.priority === 'high' ? 'text-red-500' : 'text-amber-500'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{ticket.subject}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusBadge status={ticket.status} />
                    <StatusBadge status={ticket.priority} />
                  </div>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">
                  {new Date(ticket.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </Link>
            ))}
            {tickets.filter(t => !['resolved', 'closed'].includes(t.status)).length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No open tickets</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
