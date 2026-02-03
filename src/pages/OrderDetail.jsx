import { useParams, Link } from 'react-router-dom'
import { orders } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'
import {
  ArrowLeft, Package, Truck, CheckCircle, Clock, MapPin,
  FileText, Copy, ExternalLink
} from 'lucide-react'

const trackingSteps = [
  { status: 'pending', label: 'Order Placed', icon: FileText },
  { status: 'processing', label: 'Processing', icon: Package },
  { status: 'shipped', label: 'Shipped', icon: Truck },
  { status: 'delivered', label: 'Delivered', icon: CheckCircle },
]

const statusOrder = { pending: 0, processing: 1, shipped: 2, delivered: 3 }

export default function OrderDetail() {
  const { id } = useParams()
  const order = orders.find(o => o.id === id)

  if (!order) {
    return (
      <div className="text-center py-20">
        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-900">Order not found</h2>
        <p className="text-gray-500 mt-1">The order you&apos;re looking for doesn&apos;t exist.</p>
        <Link to="/orders" className="btn-primary inline-block mt-4">Back to Orders</Link>
      </div>
    )
  }

  const currentStep = statusOrder[order.status] ?? -1
  const isCancelled = order.status === 'cancelled'
  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 0
  const tax = subtotal * 0.0875

  const copyTracking = () => {
    if (order.trackingNumber) {
      navigator.clipboard.writeText(order.trackingNumber)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/orders" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{order.id}</h1>
            <StatusBadge status={order.status} />
          </div>
          <p className="text-gray-500 mt-0.5">
            Placed on {new Date(order.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Progress Tracker */}
      {!isCancelled && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Order Progress</h2>
          <div className="flex items-center justify-between relative">
            {/* Line */}
            <div className="absolute top-5 left-[10%] right-[10%] h-0.5 bg-gray-200">
              <div
                className="h-full bg-primary-500 transition-all duration-500"
                style={{ width: `${Math.min((currentStep / (trackingSteps.length - 1)) * 100, 100)}%` }}
              />
            </div>

            {trackingSteps.map((step, i) => {
              const isComplete = i <= currentStep
              const isCurrent = i === currentStep
              return (
                <div key={step.status} className="flex flex-col items-center relative z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                    isComplete
                      ? 'bg-primary-600 border-primary-600 text-white'
                      : 'bg-white border-gray-300 text-gray-400'
                  } ${isCurrent ? 'ring-4 ring-primary-100' : ''}`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-medium mt-2 ${isComplete ? 'text-primary-700' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {isCancelled && (
        <div className="card bg-red-50 border-red-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-red-900">Order Cancelled</h3>
              <p className="text-sm text-red-700">This order has been cancelled. A refund will be processed within 3-5 business days.</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
          <div className="divide-y divide-gray-100">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-900">
                  ${(item.price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-900">${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tax</span>
              <span className="text-gray-900">${tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-4">
          {/* Shipping info */}
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Shipping Details</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                <p className="text-sm text-gray-600">{order.shippingAddress}</p>
              </div>
              {order.trackingNumber && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Tracking Number</p>
                  <div className="flex items-center gap-2">
                    <code className="text-sm font-mono text-primary-700 bg-primary-50 px-2 py-1 rounded">
                      {order.trackingNumber}
                    </code>
                    <button onClick={copyTracking} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
              {order.estimatedDelivery && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">
                      {order.deliveredDate ? 'Delivered' : 'Estimated Delivery'}
                    </p>
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(order.deliveredDate || order.estimatedDelivery).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Need Help?</h3>
            <div className="space-y-2">
              <Link to="/support/new" className="btn-secondary w-full text-sm flex items-center justify-center gap-2">
                <ExternalLink className="w-4 h-4" />
                Open Support Ticket
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
