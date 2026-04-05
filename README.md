# 💰 Finance Dashboard

A modern, responsive Finance Dashboard web application built with React, Vite, and Tailwind CSS. Manage your finances with an intuitive interface featuring real-time data visualization, transaction management, and role-based access control.

## 🌟 Features

### 1. Dashboard Overview
- **Summary Cards** displaying:
  - Total Balance
  - Total Income
  - Total Expenses
- **Balance Trend Chart**: Line chart showing income, expenses, and balance trends over time
- **Expense Breakdown**: Pie chart visualizing category-wise expense distribution
- **Financial Insights**:
  - Highest spending category
  - Income vs Expenses comparison
  - Average transaction amount
- **Recent Transactions**: Quick view of the latest 5 transactions

### 2. Transactions Management
- **Complete Transaction List** with columns:
  - Date
  - Description
  - Category
  - Amount
  - Type (Income/Expense)
- **Search Functionality**: Filter by category name or description
- **Type Filter**: View All, Income only, or Expense only transactions
- **Smart Sorting**:
  - Newest/Oldest First
  - Highest/Lowest Amount
- **Transaction Counter**: Shows filtered vs total transactions

### 3. Role-Based Access Control (Frontend)
- **Viewer Role**:
  - View all data and reports
  - Cannot modify transactions
- **Admin Role**:
  - View all data
  - Add new transactions via modal form
  - Delete transactions
  - Full data management capabilities
- **Quick Toggle**: Easy role switching via header button

### 4. Theme Support
- **Light Mode**: Clean, professional appearance perfect for daytime use
- **Dark Mode**: Eye-friendly dark theme for evening viewing
- **Persistent Theme**: Your preference is saved to localStorage
- **System-wide**: Theme applies to all components consistently

### 5. Data Persistence
- **localStorage Integration**: All data persists between sessions
- **Automatic Save**: Transactions, role, and theme preferences save automatically
- **Mock Data**: 15 pre-loaded transactions for immediate use
- **Data Recovery**: Falls back to mock data if localStorage is cleared

### 6. Responsive Design
- **Mobile-Optimized**: Fully functional on phones and tablets
- **Tablet-Friendly**: Optimized layouts for medium screens
- **Desktop Responsive**: Enhanced multi-column layouts for large displays
- **Touch-Friendly**: Buttons and interactive elements sized for touchscreens

## 🛠️ Tech Stack

### Frontend Framework
- **React 19.2.4**: Modern component-based UI library
- **Vite 8.0.3**: Lightning-fast build tool and dev server
- **React DOM 19.2.4**: React rendering library

### Styling & UI
- **Tailwind CSS 4.2.2**: Utility-first CSS framework
- **PostCSS 8.5.8**: CSS transformations and autoprefixer
- **Custom CSS**: Smooth animations and scrollbar styling

### Data Visualization
- **Recharts 3.8.1**: Composable React components for charts
  - Line charts for trend analysis
  - Pie charts for category breakdown

### Development Tools
- **@vitejs/plugin-react 6.0.1**: React Fast Refresh for Vite
- **Autoprefixer 10.4.27**: Automatic vendor prefixing for CSS

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx
│   ├── Charts.jsx
│   ├── Header.jsx
│   ├── Insights.jsx
│   ├── Modal.jsx
│   ├── SummaryCard.jsx
│   ├── TransactionForm.jsx
│   └── TransactionsTable.jsx
├── pages/              # Page components
│   ├── DashboardPage.jsx
│   └── TransactionsPage.jsx
├── context/            # React Context for state management
│   └── FinanceContext.jsx
├── hooks/              # Custom React hooks
│   └── useFinance.js
├── utils/              # Helper functions
│   └── helpers.js
├── data/               # Mock data
│   └── mockTransactions.js
├── App.jsx             # Main app component
├── main.jsx            # React entry point
└── index.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** (v7 or higher)

### Installation

1. **Clone or download the project**
   ```bash
   cd d:\Zorvyn FNAssign
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The application will automatically open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be output to the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 💡 Usage Guide

### Dashboard View
1. **Summary Cards**: Get an at-a-glance view of your financial status
2. **Charts**: Visualize trends and category breakdowns
3. **Insights**: Quick statistical summaries
4. **Recent Transactions**: See your latest 5 transactions

### Transactions View
1. **Search**: Type category name or keyword to find transactions
2. **Filter**: Click "Filter by Type" dropdown to show Income, Expense, or All
3. **Sort**: Choose sorting preference from the "Sort By" dropdown
4. **Add Transaction** (Admin only):
   - Click "+ Add Transaction" button
   - Fill in the form:
     - Select Income or Expense
     - Enter amount
     - Choose category
     - Add optional description
   - Click "Add Transaction" to save

### Switching Roles
1. Click the **Role** dropdown in the header
2. Select desired role:
   - **Viewer**: Read-only access
   - **Admin**: Can add and delete transactions
3. Permission changes apply immediately

### Theme Switching
1. Click the **🌙 / ☀️** icon in the top-right corner
2. Interface switches to Light/Dark mode
3. Preference is saved automatically

## 📊 Mock Data Overview

The application comes with 15 pre-loaded transactions across various categories:
- **Income**: Salary, Freelance work, Bonus
- **Expenses**: Groceries, Dining, Shopping, Entertainment, Transportation, Utilities, Healthcare

All data is stored in localStorage and persists between sessions.

## 🎨 Design Features

### Visual Hierarchy
- Clean card-based layout with proper spacing
- Consistent typography and color scheme
- Visual feedback (hover states, transitions)

### Color Scheme
- **Primary Blue**: `#3b82f6` - Main actions and highlights
- **Success Green**: `#10b981` - Income and positive metrics
- **Danger Red**: `#ef4444` - Expenses and warnings
- **Neutral Grays**: Slate palette for backgrounds and text

### Accessibility
- Semantic HTML structure
- Proper contrast ratios for readability
- Keyboard accessible controls
- Clear visual states for interactive elements

## 🔒 Data Privacy

**Important**: This is a frontend-only application
- All data is stored in your browser's localStorage
- No data is sent to external servers
- Clearing browser data will clear all transactions (revert to mock data)
- Refresh the page or close/reopen browser doesn't affect data

## 🐛 Troubleshooting

### Development Server Won't Start
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm run dev
```

### Port 5173 Already in Use
```bash
# Vite will automatically use the next available port
```

### Dark Mode Not Working
- Ensure JavaScript is enabled
- Check browser's localStorage is not disabled
- Try clearing browser cache

### Data Not Persisting
- Check if localStorage is enabled in browser settings
- Verify you're not using private/incognito mode
- Check browser console for errors (F12)

## 📈 Future Enhancements

Possible improvements for future versions:
- Backend API integration for data persistence
- User authentication and multi-user support
- Advanced filtering and date range selection
- Budget goals and spending alerts
- Transaction categories customization
- Export data to CSV/PDF
- Mobile app version
- Recurring transactions
- Multi-currency support

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a modern Finance Dashboard demonstration using React, Vite, and Tailwind CSS.

## 🤝 Support

For issues or feature requests, feel free to create an issue or contribute to the project.

---

**Happy tracking! 💹**
