import React from 'react'
import { Link } from 'react-router-dom'
import { FaCreditCard, FaChartPie, FaTrophy, FaHome, FaShoppingCart, FaPiggyBank, FaArrowRight, FaCheck } from 'react-icons/fa'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            💰 Budget Tracker
          </div>
          <div className="flex gap-4">
            <Link to="/auth" className="btn btn-secondary">
              Login
            </Link>
            <Link to="/auth" className="btn btn-primary">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Master Your Budget as an International Student
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Track expenses, set budgets, and reach your financial goals. Built for international students in Europe who want to manage their money smartly.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/auth" className="btn btn-primary text-lg px-8 py-3 flex items-center gap-2">
              Get Started Free <FaArrowRight />
            </Link>
            <a href="#features" className="btn btn-secondary text-lg px-8 py-3">
              Learn More
            </a>
          </div>
        </div>

        {/* Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <p className="text-3xl font-bold text-blue-600">100%</p>
            <p className="text-gray-600">Free to Use</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <p className="text-3xl font-bold text-blue-600">Secure</p>
            <p className="text-gray-600">Firebase Powered</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <p className="text-3xl font-bold text-blue-600">Your Data</p>
            <p className="text-gray-600">Always Private</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Everything You Need to Budget Smart
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Feature 1 */}
            <div className="p-6 bg-blue-50 rounded-lg">
              <FaCreditCard className="text-3xl text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Track Every Expense</h3>
              <p className="text-gray-600">
                Log your spending in seconds. Categorize rent, groceries, transport, and more to see where your money goes.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-green-50 rounded-lg">
              <FaChartPie className="text-3xl text-green-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Visual Insights</h3>
              <p className="text-gray-600">
                See your spending breakdown by category with beautiful charts and monthly summaries at a glance.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-purple-50 rounded-lg">
              <FaHome className="text-3xl text-purple-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Rent + Groceries</h3>
              <p className="text-gray-600">
                Quick dashboard view of your two biggest expenses. Keep these under control and save more money.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 bg-yellow-50 rounded-lg">
              <FaShoppingCart className="text-3xl text-yellow-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Monthly Budgets</h3>
              <p className="text-gray-600">
                Set spending limits for each category. Watch color-coded progress bars show if you're on track.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 bg-indigo-50 rounded-lg">
              <FaTrophy className="text-3xl text-indigo-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Savings Goals</h3>
              <p className="text-gray-600">
                Plan for your holiday, emergency fund, or future. Track progress toward each goal visually.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 bg-pink-50 rounded-lg">
              <FaPiggyBank className="text-3xl text-pink-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Contribution Tracking</h3>
              <p className="text-gray-600">
                Add money toward goals, investments, and other financial targets right from your expense tracker.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Students Love It */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Built for International Students in Europe
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Common Student Challenges</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 items-start">
                  <span className="text-red-500 mt-1">●</span>
                  <span className="text-gray-700">Balancing rent, groceries, and social life on a tight budget</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-red-500 mt-1">●</span>
                  <span className="text-gray-700">No clear visibility into where money is being spent</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-red-500 mt-1">●</span>
                  <span className="text-gray-700">Unexpected costs catching you off guard</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-red-500 mt-1">●</span>
                  <span className="text-gray-700">Struggling to save for travel or emergencies</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-red-500 mt-1">●</span>
                  <span className="text-gray-700">Complex budgeting tools that are hard to use</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">How We Help</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 items-start">
                  <FaCheck className="text-green-500 mt-1" />
                  <span className="text-gray-700">Simple, one-click expense logging</span>
                </li>
                <li className="flex gap-3 items-start">
                  <FaCheck className="text-green-500 mt-1" />
                  <span className="text-gray-700">Real-time visibility of spending patterns</span>
                </li>
                <li className="flex gap-3 items-start">
                  <FaCheck className="text-green-500 mt-1" />
                  <span className="text-gray-700">Budget alerts to stay in control</span>
                </li>
                <li className="flex gap-3 items-start">
                  <FaCheck className="text-green-500 mt-1" />
                  <span className="text-gray-700">Goal tracking to make savings a game</span>
                </li>
                <li className="flex gap-3 items-start">
                  <FaCheck className="text-green-500 mt-1" />
                  <span className="text-gray-700">Built specifically for student budgets</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-blue-600 text-white text-2xl font-bold rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Sign Up</h3>
              <p className="text-gray-600 text-sm">
                Create a free account with your email.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white text-2xl font-bold rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Set Budgets</h3>
              <p className="text-gray-600 text-sm">
                Define monthly limits for each category.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white text-2xl font-bold rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Log Expenses</h3>
              <p className="text-gray-600 text-sm">
                Track spending as you go through your month.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white text-2xl font-bold rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                4
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Achieve Goals</h3>
              <p className="text-gray-600 text-sm">
                Watch your savings grow and hit targets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Take Control of Your Budget?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join hundreds of students managing their finances smarter.
          </p>
          <Link to="/auth" className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition">
            Sign Up For Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">💰 Budget Tracker</h3>
              <p className="text-gray-400">
                Smart budgeting for international students in Europe.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Features</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#features" className="hover:text-white">Expense Tracking</a></li>
                <li><a href="#features" className="hover:text-white">Budget Management</a></li>
                <li><a href="#features" className="hover:text-white">Savings Goals</a></li>
                <li><a href="#features" className="hover:text-white">Financial Insights</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Security</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Firebase Protected</li>
                <li>Your Data is Private</li>
                <li>No Ads or Tracking</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Budget Tracker for Students. Made for international students worldwide. 🇳🇱</p>
            <p className="mt-2 text-sm text-gray-500">Made by Ates Parilti</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
