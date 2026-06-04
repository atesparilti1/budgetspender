# Dutch Student Budget Tracker

A modern web application designed to help international students in the Netherlands manage their finances and track expenses effectively.

## Features

- 💳 **Track Expenses** - Record daily spending with descriptions, amounts, and categories
- 📊 **Categorize Spending** - Organize expenses by categories (Rent, Groceries, Transport, Entertainment, Utilities, Other)
- 💰 **Monthly Budget** - Set and monitor monthly budgets for each spending category
- 🏠 **Rent + Groceries Dashboard** - Quick overview of major expenses (rent and groceries)
- 🎯 **Savings Goals** - Create and track progress toward financial goals
- 👤 **User Profiles** - Manage account settings and currency preferences
- 🔐 **Secure Authentication** - User login/signup with Firebase Authentication

## Tech Stack

- **Frontend**: React 18, React Router DOM, Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore Database)
- **Build Tool**: Vite
- **Icons**: React Icons

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account

## Installation

1. **Clone or download the project**
```bash
cd budget_website
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up Firebase**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Email/Password)
   - Create a Firestore database
   - Copy your Firebase configuration

4. **Configure environment variables**
   - Copy `.env.example` to `.env.local`
   - Fill in your Firebase credentials:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_id
VITE_FIREBASE_APP_ID=your_app_id
```

## Running the Application

### Development Mode
```bash
npm run dev
```
The app will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
budget_website/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── ExpenseForm.jsx
│   │   ├── ExpenseList.jsx
│   │   ├── CategoryChart.jsx
│   │   ├── BudgetForm.jsx
│   │   ├── BudgetBar.jsx
│   │   ├── SavingsGoalsForm.jsx
│   │   └── GoalProgressBar.jsx
│   ├── pages/
│   │   ├── AuthPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ExpensesPage.jsx
│   │   ├── GoalsPage.jsx
│   │   └── ProfilePage.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── config/
│   │   └── firebase.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── .env.example
```

## Database Schema (Firestore)

### Collections

**expenses**
```
{
  userId: string,
  description: string,
  amount: number,
  category: string,
  date: timestamp,
  createdAt: timestamp
}
```

**budgets**
```
{
  userId: string,
  category: string,
  limit: number,
  createdAt: timestamp
}
```

**goals**
```
{
  userId: string,
  name: string,
  description: string,
  targetAmount: number,
  savedAmount: number,
  createdAt: timestamp
}
```

**users**
```
{
  targetSavings: number,
  currency: string
}
```

## Features in Detail

### Dashboard
- View total spending for the current month
- Quick overview of rent and grocery expenses
- Monthly budget overview with progress bars
- Recent transactions list
- Set or modify monthly budgets

### Expenses Page
- Add new expenses with category and date
- View all expenses with filtering
- See spending breakdown by category
- Delete individual expenses
- Monthly summary of expenses by category

### Savings Goals
- Create financial goals with target amounts
- Track progress toward each goal
- View all active goals with progress bars
- Delete completed or unwanted goals

### Profile
- View account information
- Set monthly savings goal
- Choose currency preference
- Logout option

## Tips for Students

1. **Track Rent Separately** - Rent is usually the largest expense, monitor it closely
2. **Weekly Grocery Checkups** - Review grocery spending weekly to avoid overspending
3. **Set Realistic Budgets** - Start with budgets based on your actual spending patterns
4. **Use Savings Goals** - Set goals for travel, emergency fund, or specific purchases
5. **Review Monthly** - Check your spending patterns every month to identify areas to cut

## Notes

- All data is stored securely in Firebase
- No credit card information is stored
- Suitable for any currency (€, $, £, etc.)
- Mobile-friendly responsive design

## Future Enhancements

- Budget recommendations based on spending patterns
- Expense reports and analytics
- Multi-currency support with conversion
- Bill splitting with roommates
- Recurring expense templates
- Export data to CSV/PDF

## Support

For issues or questions, please check the Firebase console to ensure your configuration is correct.

## License

MIT License - feel free to use this project for personal or educational purposes.

---

**Happy budgeting! 💚** Help international students in the Netherlands manage their finances better!
