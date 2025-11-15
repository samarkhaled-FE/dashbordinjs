# Admin Dashboard

A modern, fully-featured admin dashboard built with React, Vite, and Tailwind CSS v4. This dashboard provides a comprehensive interface for managing products, customers, transactions, and visualizing data through interactive charts.

![Dashboard Preview](public/dashboard.png)

## 🚀 Features

### 📊 Dashboard & Analytics
- **Real-time Statistics**: Display key metrics including revenue, users, transactions, and products
- **Interactive Charts**: Revenue & transaction trends, gender ratio analysis, inventory management
- **Recent Transactions Table**: Quick overview of latest transactions with sorting and pagination

### 📦 Product Management
- **Product Listing**: View all products with images, prices, and stock levels
- **Product CRUD**: Create, update, and delete products
- **Stock Management**: Track and manage inventory levels
- **Search & Filter**: Easy product discovery

### 👥 Customer Management
- **Customer Directory**: View all customers with avatars and contact information
- **Role Management**: Manage user roles and permissions
- **Customer Actions**: Delete or manage customer accounts

### 💳 Transaction Management
- **Transaction List**: View all transactions with status tracking
- **Order Details**: Comprehensive order information including items, shipping, and billing
- **Status Updates**: Process orders through different stages (Processing → Shipped → Delivered)
- **Transaction History**: Complete audit trail of all transactions

### 📈 Advanced Charts
- **Bar Charts**: Product performance, customer analytics
- **Line Charts**: Active users, revenue trends, product SKU tracking, discount analytics
- **Pie/Doughnut Charts**: Order fulfillment ratio, stock availability, revenue distribution, user demographics

### 🛠️ Additional Tools
- **Stopwatch**: Built-in timer utility
- **Coupon Generator**: Create promotional codes
- **Coin Toss**: Random decision maker

## 🛠️ Tech Stack

### Frontend
- **React** 18.3.1 - UI library
- **React Router DOM** 6.30.1 - Client-side routing
- **Vite** 6.4.1 - Build tool and dev server
- **Tailwind CSS** 4.1.16 - Utility-first CSS framework

### Charts & Visualization
- **Chart.js** 4.5.1 - Powerful charting library
- **react-chartjs-2** 5.3.1 - React wrapper for Chart.js

### Data Management
- **react-table** 7.8.0 - Flexible table component with sorting & pagination

### Icons
- **react-icons** 5.5.0 - Popular icon library

### Development Tools
- **ESLint** 9.39.1 - Code linting
- **@vitejs/plugin-react** 4.7.0 - React support for Vite
- **@tailwindcss/vite** 4.1.16 - Tailwind CSS v4 integration

## 📁 Project Structure

```
dashboard/
├── public/
│   ├── dashboard.png
│   └── ...
├── src/
│   ├── assets/           # Images and static assets
│   │   ├── data.json     # Category and transaction data
│   │   └── images/
│   ├── components/       # Reusable components
│   │   ├── Charts.jsx
│   │   ├── DashboardTable.jsx
│   │   ├── Loader.jsx
│   │   ├── Sidebar.jsx
│   │   └── TableHOC.jsx
│   ├── data/             # Mock data (JSON files)
│   │   ├── barCharts.json
│   │   ├── customers.json
│   │   ├── dashboard.json
│   │   ├── lineCharts.json
│   │   ├── pieCharts.json
│   │   ├── productManagement.json
│   │   ├── products.json
│   │   ├── transactionManagement.json
│   │   └── transactions.json
│   ├── pages/            # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Customer.jsx
│   │   ├── Products.jsx
│   │   ├── Transaction.jsx
│   │   ├── Landing.jsx
│   │   ├── apps/         # Utility apps
│   │   ├── charts/       # Chart pages
│   │   └── management/   # Management pages
│   ├── styles/           # CSS modules and global styles
│   │   ├── globals.css
│   │   ├── Dashboard.module.css
│   │   ├── Products.module.css
│   │   └── ...
│   ├── App.jsx           # Main app component with routing
│   ├── main.jsx          # Application entry point
│   └── types.js          # Type definitions
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dashboard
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
   ```
   Navigate to http://localhost:5173 (or the port shown in terminal)
   ```

### Build for Production

```bash
npm run build
```

The optimized production build will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 🎨 Styling

This project uses **Tailwind CSS v4** with a modern architecture:

- **No PostCSS config needed** - Built-in to Tailwind v4
- **No tailwind.config.js** - Configuration via CSS using `@theme`
- **Vite plugin integration** - Seamless development experience

### Theme Configuration

Custom theme values are defined in `src/styles/globals.css`:

```css
@theme {
  --color-primary: rgb(0, 98, 255);
  --color-danger: rgb(201, 9, 9);
  --color-success: rgb(0, 195, 0);
  --color-purple: rgb(47, 0, 255);
  --spacing-4_5: 1.125rem;
}
```

## 🗂️ Data Management

### Mock Data Structure

All mock data is centralized in the `src/data/` directory as JSON files:

- **customers.json** - Customer information and table columns
- **products.json** - Product catalog with pricing and inventory
- **transactions.json** - Transaction history and status
- **dashboard.json** - Widget data, charts, and metrics
- **barCharts.json** - Bar chart configurations and data
- **lineCharts.json** - Line chart configurations and data
- **pieCharts.json** - Pie/doughnut chart configurations
- **productManagement.json** - Product management defaults
- **transactionManagement.json** - Order management data

### Replacing Mock Data with Real API

To integrate with a real backend:

1. Create an API service layer in `src/services/`
2. Replace JSON imports with API calls
3. Add loading states and error handling
4. Implement data mutations (POST, PUT, DELETE)

Example:
```javascript
// Before (Mock)
import productsData from '../data/products.json';

// After (Real API)
import { fetchProducts } from '../services/api';
const { data: productsData } = await fetchProducts();
```

## 🔐 Authentication

Currently, the dashboard does not include authentication. To add authentication:

1. Install authentication library (e.g., `@auth0/auth0-react`, `firebase`)
2. Create authentication context/provider
3. Add protected routes
4. Implement login/logout functionality

## 🌐 Routing

The application uses **React Router v6** with lazy loading for optimal performance:

- `/` - Landing page
- `/admin/dashboard` - Main dashboard
- `/admin/products` - Product management
- `/admin/customer` - Customer management
- `/admin/transaction` - Transaction management
- `/admin/product/:id` - Individual product management
- `/admin/transaction/:id` - Individual transaction management
- `/admin/chart/bar` - Bar charts
- `/admin/chart/line` - Line charts
- `/admin/chart/pie` - Pie charts
- `/admin/app/stopwatch` - Stopwatch utility
- `/admin/app/coupon` - Coupon generator
- `/admin/app/toss` - Coin toss

## 🐛 Known Issues & Solutions

### Port Already in Use
If port 5173 is in use, Vite will automatically try the next available port (5174, 5175, etc.)

### Hot Module Replacement (HMR)
If HMR stops working, restart the dev server with `npm run dev`

### Build Errors
Clear the cache and rebuild:
```bash
rm -rf node_modules dist
npm install
npm run build
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Use ESLint configuration provided
- Follow React best practices
- Use functional components and hooks
- Write meaningful commit messages

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ for modern web development

## 🙏 Acknowledgments

- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Chart.js](https://www.chartjs.org/) - Charting library
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library
- [React Router](https://reactrouter.com/) - Routing solution

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the documentation

## 🔄 Changelog

### Version 1.0.0 (November 2025)
- ✅ Initial release
- ✅ Full dashboard with analytics
- ✅ Product, customer, and transaction management
- ✅ Interactive charts and visualizations
- ✅ Utility apps (stopwatch, coupon generator, coin toss)
- ✅ Responsive design
- ✅ Mock data architecture
- ✅ Migrated to Tailwind CSS v4
- ✅ Updated to latest dependencies (React 18.3, Vite 6, etc.)
- ✅ Fixed React Router v7 compatibility warnings
- ✅ Fixed React 18 key prop warnings

---

**Built with modern web technologies for a blazing-fast development experience! 🚀**

