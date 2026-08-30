# Argent Bank - Frontend

A banking application built with React and Redux. Users can authenticate, view their bank accounts, and manage their personal information.

## 📋 Description

Argent Bank is a frontend application that interacts with a RESTful API backend to manage banking accounts. Key features include:

- User authentication with JWT tokens
- View bank accounts and balances
- Update personal information (first name, last name)
- Persistent session management
- Comprehensive error handling with user-friendly messages

## 🛠️ Tech Stack

| Technology    | Version | Purpose                 |
| ------------- | ------- | ----------------------- |
| React         | 19.2.7  | UI Framework            |
| Redux Toolkit | 2.12.0  | State management        |
| React Router  | 8.2.0   | Client-side routing     |
| Redux Persist | 6.0.0   | State persistence       |
| Vite          | 8.1.1   | Build tool & dev server |
| ESLint        | 10.6.0  | Code linting            |

## 📦 Dependencies

- `react` - Core React library
- `react-dom` - React DOM rendering
- `react-redux` - React-Redux bindings
- `@reduxjs/toolkit` - Redux state management
- `react-router` - SPA routing
- `redux-persist` - localStorage persistence

## 🚀 Installation & Setup

### Prerequisites

- Node.js 16 or higher
- npm or yarn

### Backend Setup

**Important:** The backend API is required for this application to work. For complete backend installation instructions, visit:

👉 [Argent Bank API Repository](https://github.com/OpenClassrooms-Student-Center/Project-10-Bank-API)

All setup steps for the backend are documented there.

### Frontend Installation

```bash
# Clone the repository
git clone <frontend-repo-url>
cd argent-bank

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Linting

```bash
# Run ESLint
npm run lint
```

## 📁 Project Architecture

```
src/
├── api/
│   └── userApi.js                 # API calls (login, fetchProfile, updateUserName)
├── errors/
│   └── errorshandler.js           # Error formatting & handling utilities
├── features/
│   ├── components/
│   │   ├── Header.jsx             # Navigation header component
│   │   └── Footer.jsx             # Footer component
│   ├── homepage/
│   │   ├── Homepage.jsx           # Landing page
│   │   └── components/
│   │       └── FeatureItem.jsx    # Feature card component
│   ├── profile/
│   │   ├── Profile.jsx            # User profile page
│   │   ├── profileSlice.jsx       # Redux slice (user data & profile state)
│   │   └── components/
│   │       └── Transaction.jsx    # Transaction/account display component
│   └── signIn/
│       ├── SignIn.jsx             # Authentication form page
│       └── signInSlice.jsx        # Redux slice (token & auth state)
├── hooks/
│   ├── useAuth.js                 # Authentication logic hook
│   └── useUpdateName.js           # Profile update hook
├── services/
│   └── UserService.js             # Business logic, validation, error handling
├── styles/
│   └── main.css                   # Global styles and component styling
├── App.jsx                        # Root component with routing
├── main.jsx                       # Application entry point
├── store.js                       # Redux store & Redux Persist configuration
└── assets/                        # Images and static assets
```

### Architecture Principles

- **API Layer** (`api/`): Handles HTTP requests to the backend
- **Services** (`services/`): Encapsulates business logic, validation, and error normalization
- **Redux** (`features/*/Slice.jsx`): Centralized state management for auth and user data
- **Hooks** (`hooks/`): Custom React hooks orchestrate services and Redux actions
- **Components** (`features/`): UI presentation layer with minimal logic
- **Error Handling** (`errors/`): Centralized error formatting for user-friendly messages

## 🔌 API Endpoints

| Endpoint        | Method | Description             | Authentication     |
| --------------- | ------ | ----------------------- | ------------------ |
| `/user/login`   | POST   | Authenticate user       | No                 |
| `/user/profile` | POST   | Retrieve user profile   | Yes (Bearer Token) |
| `/user/profile` | PUT    | Update user information | Yes (Bearer Token) |

**Base URL**: `http://localhost:3001/api/v1`

## 🔐 Security Features

- JWT token-based authentication
- Client-side input validation (email format, password strength, name format)
- Automatic redirect to login when unauthenticated
- Redux Persist for secure token management

## 📝 Development Notes

- Backend must be running on `http://localhost:3001`
- Demo credentials: `tony@stark.com` / `password123`
- Network errors are formatted into user-friendly messages
- Redux Persist maintains authentication state across page reloads
- All API calls include proper error handling and user feedback

## 🚀 Next Steps: Transactions Feature

The second phase of this project focuses on implementing **accounts and transactions management** features.

The backend API has been designed with the following transaction-related endpoints:

| Method   | Endpoint                                                 | Description                            | Auth |
| -------- | -------------------------------------------------------- | -------------------------------------- | ---- |
| `GET`    | `/accounts`                                              | Retrieve user's accounts               | Yes  |
| `GET`    | `/account/{accountId}`                                   | Retrieve account with its transactions | Yes  |
| `PATCH`  | `/account/{accountId}/transactions/{transactionId}`      | Update transaction details             | Yes  |
| `DELETE` | `/account/{accountId}/transactions/{transactionId}/note` | Delete transaction note                | Yes  |

### Planned Functionalities

- **Account Management**: Display user's accounts with balance and account type
- **Transaction Retrieval**: Fetch transactions for a specific account
- **Transaction Updates**: Modify transaction category and notes
- **Transaction Notes**: Add, update, or delete notes on transactions

### Authentication

All transaction endpoints require a valid JWT token obtained during the login process. The token must be included in the request header:

```
Authorization: Bearer <JWT>
```

### Implementation Status

- ✅ Phase 1: Authentication & User Profile (Complete)
- 📋 Phase 2: Transactions & Accounts (Planned)

Detailed API specifications and request/response models are documented in the project's OpenAPI/Swagger documentation.


