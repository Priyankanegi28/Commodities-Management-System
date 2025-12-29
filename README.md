# 🏬 Commodities Management System
A complete Commodities Management System with role-based access control, built for the Slooze frontend challenge. This application features authentication, dashboard analytics, product management, and theme switching capabilities.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (version 16.x or higher)
- **npm** (version 8.x or higher) or **yarn**


### Installation & Running Locally

1. **Clone the repository**
```bash
git clone https://github.com/Priyankanegi28/Commodities-Management-System.git
cd Commodities-Management-System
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
Navigate to [http://localhost:5173](http://localhost:5173)

5. **Use demo credentials**
   - **Manager**: `manager@slooze.com` / `password`
   - **Store Keeper**: `keeper@slooze.com` / `password`


## 🏗️ Project Structure

```
Commodities-Management-System/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable components
│   │   ├── Layout.jsx       # Main layout with navigation
│   │   ├── Layout.css
│   │   ├── ProtectedRoute.jsx # Route protection
│   │   ├── ProductModal.jsx  # Add/Edit product modal
│   │   |── ProductModal.css
|   |   |──SuccessNotification.jsx
|   |   └──SuccessNotification..css
|   |
│   ├── contexts/            # React contexts
│   │   ├── AuthContext.jsx  # Authentication state
│   │   └── ThemeContext.jsx # Theme management
│   ├── pages/               # Page components
│   │   ├── Login.jsx        # Login page
│   │   ├── Login.css
│   │   ├── Dashboard.jsx    # Manager dashboard
│   │   ├── Dashboard.css
│   │   ├── Products.jsx     # Products management
│   │   └── Products.css
│   ├── services/            # API services
│   │   └── api.js           # Mock API functions
│   ├── App.jsx              # Main app component
│   ├── App.css              # Global styles
│   ├── index.css           # Base styles
│   └── main.jsx            # Application entry point
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
└── README.md              # This file
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (outputs to `dist/`)
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (if configured)




