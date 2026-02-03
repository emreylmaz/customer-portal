// Demo user for authentication
export const demoUser = {
  id: 'USR-001',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@example.com',
  phone: '+1 (555) 234-5678',
  company: 'TechStart Inc.',
  avatar: null,
  joinDate: '2024-03-15',
  plan: 'Business Pro',
  address: {
    street: '742 Innovation Drive',
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'United States'
  }
}

// Orders data
export const orders = [
  {
    id: 'ORD-2024-001',
    date: '2024-12-01',
    status: 'delivered',
    total: 1249.99,
    items: [
      { name: 'MacBook Pro Case', quantity: 2, price: 49.99 },
      { name: 'Wireless Keyboard', quantity: 1, price: 149.99 },
      { name: 'Ultra-Wide Monitor 34"', quantity: 1, price: 999.99 }
    ],
    trackingNumber: 'TRK-9182736450',
    estimatedDelivery: '2024-12-05',
    deliveredDate: '2024-12-04',
    shippingAddress: '742 Innovation Drive, San Francisco, CA 94102'
  },
  {
    id: 'ORD-2024-002',
    date: '2024-12-10',
    status: 'shipped',
    total: 329.97,
    items: [
      { name: 'Ergonomic Mouse', quantity: 3, price: 79.99 },
      { name: 'USB-C Hub', quantity: 1, price: 89.99 }
    ],
    trackingNumber: 'TRK-5647382910',
    estimatedDelivery: '2024-12-15',
    deliveredDate: null,
    shippingAddress: '742 Innovation Drive, San Francisco, CA 94102'
  },
  {
    id: 'ORD-2024-003',
    date: '2024-12-12',
    status: 'processing',
    total: 2199.00,
    items: [
      { name: 'Standing Desk Electric', quantity: 1, price: 1499.00 },
      { name: 'Monitor Arm Dual', quantity: 1, price: 349.00 },
      { name: 'Cable Management Kit', quantity: 1, price: 39.00 },
      { name: 'Desk Mat XL', quantity: 1, price: 59.00 },
      { name: 'LED Desk Lamp', quantity: 1, price: 129.00 },
      { name: 'Webcam HD Pro', quantity: 1, price: 124.00 }
    ],
    trackingNumber: null,
    estimatedDelivery: '2024-12-20',
    deliveredDate: null,
    shippingAddress: '742 Innovation Drive, San Francisco, CA 94102'
  },
  {
    id: 'ORD-2024-004',
    date: '2024-11-20',
    status: 'delivered',
    total: 459.98,
    items: [
      { name: 'Noise Canceling Headphones', quantity: 1, price: 349.99 },
      { name: 'Headphone Stand', quantity: 1, price: 29.99 },
      { name: 'Audio Cable 3.5mm', quantity: 2, price: 14.99 },
      { name: 'Carrying Case', quantity: 1, price: 49.99 }
    ],
    trackingNumber: 'TRK-1029384756',
    estimatedDelivery: '2024-11-25',
    deliveredDate: '2024-11-24',
    shippingAddress: '742 Innovation Drive, San Francisco, CA 94102'
  },
  {
    id: 'ORD-2024-005',
    date: '2024-12-14',
    status: 'pending',
    total: 89.99,
    items: [
      { name: 'Mechanical Keyboard Switches (x70)', quantity: 1, price: 54.99 },
      { name: 'Keycap Set PBT', quantity: 1, price: 35.00 }
    ],
    trackingNumber: null,
    estimatedDelivery: '2024-12-22',
    deliveredDate: null,
    shippingAddress: '742 Innovation Drive, San Francisco, CA 94102'
  },
  {
    id: 'ORD-2024-006',
    date: '2024-10-05',
    status: 'delivered',
    total: 1899.00,
    items: [
      { name: 'Laptop Stand Adjustable', quantity: 2, price: 129.00 },
      { name: 'Thunderbolt Dock', quantity: 1, price: 299.00 },
      { name: 'External SSD 2TB', quantity: 2, price: 179.00 },
      { name: '4K Webcam', quantity: 1, price: 199.00 },
      { name: 'USB-C Cable Pack (5)', quantity: 1, price: 49.00 },
      { name: 'Wireless Charger Pad', quantity: 3, price: 39.00 },
      { name: 'Screen Protector Kit', quantity: 2, price: 24.99 }
    ],
    trackingNumber: 'TRK-7654321098',
    estimatedDelivery: '2024-10-10',
    deliveredDate: '2024-10-09',
    shippingAddress: '742 Innovation Drive, San Francisco, CA 94102'
  },
  {
    id: 'ORD-2024-007',
    date: '2024-12-13',
    status: 'cancelled',
    total: 649.99,
    items: [
      { name: 'Gaming Chair Pro', quantity: 1, price: 599.99 },
      { name: 'Chair Mat', quantity: 1, price: 49.99 }
    ],
    trackingNumber: null,
    estimatedDelivery: null,
    deliveredDate: null,
    shippingAddress: '742 Innovation Drive, San Francisco, CA 94102'
  }
]

// Support tickets
export const tickets = [
  {
    id: 'TKT-001',
    subject: 'Monitor flickering issue after firmware update',
    category: 'Technical Support',
    priority: 'high',
    status: 'open',
    createdAt: '2024-12-13T10:30:00',
    updatedAt: '2024-12-14T09:15:00',
    orderId: 'ORD-2024-001',
    messages: [
      {
        id: 1,
        sender: 'customer',
        name: 'Sarah Johnson',
        message: 'After the latest firmware update, my Ultra-Wide Monitor 34" has been flickering intermittently. It happens mainly when switching between applications. I\'ve tried different cables and ports but the issue persists.',
        timestamp: '2024-12-13T10:30:00'
      },
      {
        id: 2,
        sender: 'agent',
        name: 'Alex from Support',
        message: 'Hi Sarah, I\'m sorry to hear about the flickering issue. This is a known issue with firmware v2.4.1. Could you please try the following: 1) Go to Monitor Settings > System > Firmware, 2) Roll back to v2.3.8, 3) Restart the monitor. Let me know if this resolves the issue.',
        timestamp: '2024-12-13T14:20:00'
      },
      {
        id: 3,
        sender: 'customer',
        name: 'Sarah Johnson',
        message: 'Thanks Alex! I rolled back the firmware and the flickering has reduced but hasn\'t completely stopped. It still happens occasionally when I have multiple windows open.',
        timestamp: '2024-12-14T09:15:00'
      }
    ]
  },
  {
    id: 'TKT-002',
    subject: 'Request for invoice copy - Order ORD-2024-004',
    category: 'Billing',
    priority: 'low',
    status: 'resolved',
    createdAt: '2024-12-10T16:45:00',
    updatedAt: '2024-12-11T08:30:00',
    orderId: 'ORD-2024-004',
    messages: [
      {
        id: 1,
        sender: 'customer',
        name: 'Sarah Johnson',
        message: 'Hi, I need a copy of the invoice for order ORD-2024-004 for our company records. Could you please send it to our billing department at billing@techstart.com?',
        timestamp: '2024-12-10T16:45:00'
      },
      {
        id: 2,
        sender: 'agent',
        name: 'Maria from Billing',
        message: 'Hi Sarah! I\'ve sent the invoice copy to billing@techstart.com. You should receive it within the next few minutes. Please let me know if you need anything else!',
        timestamp: '2024-12-11T08:30:00'
      }
    ]
  },
  {
    id: 'TKT-003',
    subject: 'Shipping delay for standing desk order',
    category: 'Shipping',
    priority: 'medium',
    status: 'in_progress',
    createdAt: '2024-12-14T11:00:00',
    updatedAt: '2024-12-14T15:30:00',
    orderId: 'ORD-2024-003',
    messages: [
      {
        id: 1,
        sender: 'customer',
        name: 'Sarah Johnson',
        message: 'My standing desk order (ORD-2024-003) has been in "processing" status for 2 days now. The estimated delivery is Dec 20, but I need it for our new office setup by Dec 18. Is there any way to expedite the shipping?',
        timestamp: '2024-12-14T11:00:00'
      },
      {
        id: 2,
        sender: 'agent',
        name: 'James from Logistics',
        message: 'Hi Sarah, I understand the urgency. I\'ve escalated your order for priority processing. The standing desk is currently being assembled and will ship within 24 hours. I\'ll upgrade you to express shipping at no additional cost. Updated estimated delivery: Dec 17.',
        timestamp: '2024-12-14T15:30:00'
      }
    ]
  },
  {
    id: 'TKT-004',
    subject: 'Return request for Gaming Chair Pro',
    category: 'Returns',
    priority: 'medium',
    status: 'resolved',
    createdAt: '2024-12-13T09:00:00',
    updatedAt: '2024-12-13T16:45:00',
    orderId: 'ORD-2024-007',
    messages: [
      {
        id: 1,
        sender: 'customer',
        name: 'Sarah Johnson',
        message: 'I\'d like to cancel and return order ORD-2024-007 (Gaming Chair Pro). We decided to go with a different chair model. The order hasn\'t shipped yet.',
        timestamp: '2024-12-13T09:00:00'
      },
      {
        id: 2,
        sender: 'agent',
        name: 'Lisa from Returns',
        message: 'Hi Sarah, since the order hasn\'t shipped yet, I\'ve cancelled it for you. A full refund of $649.99 will be processed to your original payment method within 3-5 business days. Is there anything else I can help with?',
        timestamp: '2024-12-13T12:30:00'
      },
      {
        id: 3,
        sender: 'customer',
        name: 'Sarah Johnson',
        message: 'Perfect, thank you for the quick resolution!',
        timestamp: '2024-12-13T16:45:00'
      }
    ]
  }
]

// Activity feed
export const activities = [
  { id: 1, type: 'order', icon: 'package', message: 'Order ORD-2024-005 has been placed', time: '2 hours ago', color: 'blue' },
  { id: 2, type: 'ticket', icon: 'message-circle', message: 'Support reply on TKT-003 - Shipping delay', time: '5 hours ago', color: 'green' },
  { id: 3, type: 'order', icon: 'truck', message: 'Order ORD-2024-002 has been shipped', time: '1 day ago', color: 'purple' },
  { id: 4, type: 'ticket', icon: 'message-circle', message: 'New reply on TKT-001 - Monitor flickering', time: '1 day ago', color: 'green' },
  { id: 5, type: 'order', icon: 'check-circle', message: 'Order ORD-2024-001 has been delivered', time: '2 days ago', color: 'emerald' },
  { id: 6, type: 'ticket', icon: 'ticket', message: 'Ticket TKT-004 has been resolved', time: '3 days ago', color: 'gray' },
  { id: 7, type: 'account', icon: 'credit-card', message: 'Payment method updated successfully', time: '5 days ago', color: 'amber' },
  { id: 8, type: 'order', icon: 'package', message: 'Order ORD-2024-003 is being processed', time: '4 days ago', color: 'blue' },
]

// Notifications
export const notifications = [
  { id: 1, title: 'Order Shipped', message: 'Your order ORD-2024-002 has been shipped and is on its way.', read: false, time: '1 day ago' },
  { id: 2, title: 'Support Reply', message: 'James from Logistics replied to your ticket about shipping delay.', read: false, time: '5 hours ago' },
  { id: 3, title: 'Order Delivered', message: 'Your order ORD-2024-001 has been successfully delivered.', read: true, time: '2 days ago' },
  { id: 4, title: 'Ticket Resolved', message: 'Your return request TKT-004 has been resolved.', read: true, time: '3 days ago' },
]
