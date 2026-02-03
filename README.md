# Customer Portal

A modern, responsive customer self-service portal built with React and TailwindCSS. Customers can track orders, manage support tickets, and update their profile — all from a clean, intuitive dashboard.

![Customer Portal Dashboard](https://via.placeholder.com/1200x600/3b82f6/ffffff?text=Customer+Portal+Dashboard)

## ✨ Features

### 🔐 Authentication
- Secure login with form validation
- Demo credentials for quick access
- Remember me functionality
- Protected routes

### 📊 Dashboard
- Overview stats (active orders, total spent, open tickets)
- Recent orders table with status badges
- Activity feed with real-time updates
- Quick action shortcuts

### 📦 Order Management
- Full order list with search & status filtering
- Detailed order view with item breakdown
- Visual order progress tracker (Pending → Processing → Shipped → Delivered)
- Tracking number with copy-to-clipboard
- Shipping details & estimated delivery

### 🎧 Support Tickets
- Create new support tickets with category & priority
- Threaded conversation view
- Real-time message sending
- Link tickets to related orders
- Filter by status (Open, In Progress, Resolved)

### 👤 Profile Management
- Personal information editing
- Address management
- Notification preferences with toggles
- Security settings (password change, 2FA)
- Billing & payment methods
- Plan management

## 🛠️ Tech Stack

- **React 18** — UI framework with hooks
- **React Router v6** — Client-side routing
- **TailwindCSS 3** — Utility-first styling
- **Lucide React** — Beautiful icon library
- **Vite 5** — Fast build tool & dev server
- **Context API** — State management

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/emreylmaz/customer-portal.git
cd customer-portal

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Demo Credentials

| Field    | Value              |
|----------|--------------------|
| Email    | sarah@example.com  |
| Password | demo123            |

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx       # Main layout with sidebar & header
│   └── StatusBadge.jsx  # Status/priority badge component
├── context/
│   └── AuthContext.jsx   # Authentication state management
├── data/
│   └── mockData.js      # Demo data (orders, tickets, user)
├── pages/
│   ├── Dashboard.jsx     # Main dashboard with stats & activity
│   ├── LoginPage.jsx     # Authentication page
│   ├── Orders.jsx        # Order list with search & filters
│   ├── OrderDetail.jsx   # Individual order view with tracker
│   ├── Support.jsx       # Support ticket list
│   ├── TicketDetail.jsx  # Ticket conversation view
│   ├── NewTicket.jsx     # Create new support ticket
│   └── Profile.jsx       # User profile & settings
├── App.jsx              # Router configuration
├── main.jsx             # Entry point
└── index.css            # TailwindCSS & custom styles
```

## 📸 Screenshots

| Dashboard | Orders | Support |
|-----------|--------|---------|
| ![Dashboard](https://via.placeholder.com/400x250/f1f5f9/374151?text=Dashboard) | ![Orders](https://via.placeholder.com/400x250/f1f5f9/374151?text=Orders) | ![Support](https://via.placeholder.com/400x250/f1f5f9/374151?text=Support) |

| Login | Order Detail | Profile |
|-------|-------------|---------|
| ![Login](https://via.placeholder.com/400x250/f1f5f9/374151?text=Login) | ![Order Detail](https://via.placeholder.com/400x250/f1f5f9/374151?text=Order+Detail) | ![Profile](https://via.placeholder.com/400x250/f1f5f9/374151?text=Profile) |

## 🔮 Roadmap

- [ ] Real backend API integration
- [ ] Email notifications
- [ ] File attachments for tickets
- [ ] Order return/refund flow
- [ ] Multi-language support
- [ ] Dark mode

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by [Emre Yılmaz](https://github.com/emreylmaz)
