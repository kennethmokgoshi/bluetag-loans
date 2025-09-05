'use client';

import type { Metadata } from "next";
import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  UserCircleIcon,
  CreditCardIcon,
  DocumentTextIcon,
  BellIcon,
  CogIcon,
  EyeIcon,
  EyeSlashIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowDownTrayIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const portalFeatures = [
  {
    icon: CreditCardIcon,
    title: "View Loan Balance",
    description: "Check your current loan balance and payment status in real-time",
    action: "View Balance"
  },
  {
    icon: CalendarIcon,
    title: "Payment Schedule",
    description: "See your upcoming payment dates and amounts",
    action: "View Schedule"
  },
  {
    icon: DocumentTextIcon,
    title: "Loan Documents",
    description: "Download your loan agreement and payment receipts",
    action: "View Documents"
  },
  {
    icon: CurrencyDollarIcon,
    title: "Make Payments",
    description: "Make manual payments or update your payment method",
    action: "Make Payment"
  },
  {
    icon: BellIcon,
    title: "Notifications",
    description: "Manage your payment reminders and account alerts",
    action: "Manage Alerts"
  },
  {
    icon: CogIcon,
    title: "Account Settings",
    description: "Update your contact details and preferences",
    action: "Update Details"
  }
];

const quickActions = [
  {
    title: "Make a Payment",
    description: "Pay your loan installment online",
    icon: CurrencyDollarIcon,
    color: "green",
    href: "/portal/payments"
  },
  {
    title: "Download Statement",
    description: "Get your latest loan statement",
    icon: ArrowDownTrayIcon,
    color: "blue",
    href: "/portal/documents"
  },
  {
    title: "Contact Support",
    description: "Get help with your account",
    icon: PhoneIcon,
    color: "purple",
    href: "/contact"
  }
];

export default function CustomerPortalPage() {
  const [showBalance, setShowBalance] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [userInfo, setUserInfo] = useState(null);
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: loginForm.email,
          password: loginForm.password,
          rememberMe: false
        }),
      });

      const data = await response.json();

      if (data.success) {
        setIsLoggedIn(true);
        setUserInfo(data.data.user);
        // Store token in localStorage for future requests
        localStorage.setItem('authToken', data.data.token);
      } else {
        setLoginError(data.message || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      setLoginError('Network error. Please try again.');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-white bg-opacity-20 rounded-full p-4">
                  <UserCircleIcon className="w-12 h-12 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Customer Portal
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
                Manage your loan account, make payments, and access important documents 
                all in one secure location.
              </p>
            </div>
          </div>
        </section>

        {/* Login Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-md mx-auto">
              <Card variant="elevated" className="p-8">
                <div className="text-center mb-6">
                  <UserCircleIcon className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign In to Your Account</h2>
                  <p className="text-gray-600">Access your loan information and manage your account</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={loginForm.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      required
                      value={loginForm.password}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your password"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                        Remember me
                      </label>
                    </div>
                    <div className="text-sm">
                      <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                        Forgot password?
                      </a>
                    </div>
                  </div>

                  {loginError && (
                    <div className="bg-red-50 border border-red-200 rounded-md p-3">
                      <div className="flex">
                        <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
                        <div className="ml-3">
                          <p className="text-sm text-red-800">{loginError}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Signing In...' : 'Sign In'}
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link href="/apply" className="font-medium text-blue-600 hover:text-blue-500">
                      Apply for a loan
                    </Link>
                  </p>
                </div>
              </Card>

              {/* Portal Features Preview */}
              <div className="mt-12">
                <h3 className="text-lg font-semibold text-gray-900 text-center mb-6">
                  What You Can Do in Your Portal
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {portalFeatures.slice(0, 4).map((feature, index) => (
                    <Card key={index} className="p-4 text-center">
                      <feature.icon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <h4 className="font-medium text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-xs text-gray-600">{feature.description}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Help Section */}
        <section className="py-16 bg-blue-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Need Help Accessing Your Account?
              </h2>
              <p className="text-gray-600 mb-8">
                Our customer support team is here to help you with any login issues or account questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="outline">
                  <Link href="/contact">Contact Support</Link>
                </Button>
                <Button size="lg" variant="primary">
                  Call: 065 866 9404
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Logged in dashboard view
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard Header */}
      <section className="bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {userInfo?.firstName || 'Customer'}!
              </h1>
              <p className="text-gray-600">Manage your loan account and payments</p>
            </div>
            <Button variant="outline" onClick={() => {
              setIsLoggedIn(false);
              setUserInfo(null);
              localStorage.removeItem('authToken');
            }}>
              Sign Out
            </Button>
          </div>
        </div>
      </section>

      {/* Account Overview */}
      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Current Loan */}
            <Card variant="elevated" className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Current Loan Balance</h3>
                <button onClick={() => setShowBalance(!showBalance)}>
                  {showBalance ? (
                    <EyeSlashIcon className="w-5 h-5 text-gray-400" />
                  ) : (
                    <EyeIcon className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {showBalance ? 'R4,250.00' : 'R****.**'}
              </div>
              <p className="text-sm text-gray-600">Loan #BT-2024-001</p>
            </Card>

            {/* Next Payment */}
            <Card variant="elevated" className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Next Payment</h3>
              <div className="text-2xl font-bold text-green-600 mb-2">R1,500.00</div>
              <p className="text-sm text-gray-600">Due: 15 Feb 2024</p>
              <div className="mt-3">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  <CheckCircleIcon className="w-3 h-3 mr-1" />
                  On Track
                </span>
              </div>
            </Card>

            {/* Account Status */}
            <Card variant="elevated" className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Account Status</h3>
              <div className="text-lg font-semibold text-green-600 mb-2">Good Standing</div>
              <p className="text-sm text-gray-600">All payments up to date</p>
              <div className="mt-3">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Active Loan
                </span>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className={`w-12 h-12 bg-${action.color}-100 rounded-full flex items-center justify-center mb-4`}>
                    <action.icon className={`w-6 h-6 text-${action.color}-600`} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{action.description}</p>
                  <Button size="sm" variant="outline" className="w-full">
                    <Link href={action.href}>{action.title}</Link>
                  </Button>
                </Card>
              ))}
            </div>
          </div>

          {/* Portal Features */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Account Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portalFeatures.map((feature, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                  <Button size="sm" variant="outline" className="w-full">
                    {feature.action}
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
