import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  LightBulbIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  TrophyIcon,
  BookOpenIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Financial Tips & Money Management Advice | BlueTag Loans Education",
  description: "Expert financial tips for South Africans. Learn money management, budgeting, saving strategies, and smart spending habits to improve your financial health.",
  keywords: "financial tips South Africa, money management, budgeting advice, saving tips, financial planning, personal finance tips",
  openGraph: {
    title: "Financial Tips & Money Management - BlueTag Loans",
    description: "Expert financial tips and money management advice for South Africans. Improve your financial health with practical tips.",
    type: "website",
    url: "https://bluetagloans.co.za/education/tips",
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Tips & Money Management",
    description: "Expert financial tips and money management advice for South Africans.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/education/tips",
  },
};

const tipCategories = [
  {
    icon: CurrencyDollarIcon,
    title: "Saving Money",
    description: "Smart strategies to save more and spend less",
    color: "green",
    tips: [
      "Pay yourself first - save 10% of income before any expenses",
      "Use the 24-hour rule for non-essential purchases over R500",
      "Compare prices before making any purchase over R200",
      "Cancel unused subscriptions and memberships monthly"
    ]
  },
  {
    icon: ChartBarIcon,
    title: "Budgeting Basics",
    description: "Create and stick to a budget that works",
    color: "blue",
    tips: [
      "Track every expense for one month to understand spending patterns",
      "Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings",
      "Review and adjust your budget monthly",
      "Use cash for discretionary spending to avoid overspending"
    ]
  },
  {
    icon: ShieldCheckIcon,
    title: "Emergency Planning",
    description: "Prepare for unexpected financial challenges",
    color: "amber",
    tips: [
      "Build an emergency fund of 3-6 months of expenses",
      "Start with R500 and add R200 monthly to emergency fund",
      "Keep emergency funds in a separate, easily accessible account",
      "Review and update emergency fund target annually"
    ]
  },
  {
    icon: TrophyIcon,
    title: "Smart Spending",
    description: "Make your money go further with smart choices",
    color: "purple",
    tips: [
      "Buy generic brands for basic items to save 20-30%",
      "Plan meals and shop with a list to avoid impulse purchases",
      "Use loyalty programs and cashback apps for regular purchases",
      "Buy quality items that last longer rather than cheap alternatives"
    ]
  }
];

const weeklyTips = [
  {
    week: "Week 1",
    title: "Start Tracking Your Expenses",
    description: "Use a notebook or app to record every expense for one week. You'll be surprised where your money goes!",
    action: "Download a free expense tracking app or use a simple notebook",
    difficulty: "Easy"
  },
  {
    week: "Week 2",
    title: "Create Your First Budget",
    description: "Based on your expense tracking, create a simple budget using the 50/30/20 rule.",
    action: "List your income and categorize expenses into needs, wants, and savings",
    difficulty: "Medium"
  },
  {
    week: "Week 3",
    title: "Open a Savings Account",
    description: "Open a separate savings account specifically for your emergency fund.",
    action: "Visit your bank or apply online for a high-interest savings account",
    difficulty: "Easy"
  },
  {
    week: "Week 4",
    title: "Automate Your Savings",
    description: "Set up an automatic transfer to move money to savings on payday.",
    action: "Arrange automatic transfer of R200-500 monthly to savings",
    difficulty: "Easy"
  }
];

const quickTips = [
  {
    icon: CheckCircleIcon,
    tip: "Check your bank balance daily to stay aware of your spending",
    category: "Daily Habit"
  },
  {
    icon: CheckCircleIcon,
    tip: "Cook at home 5 days a week to save R1,000+ monthly",
    category: "Saving Money"
  },
  {
    icon: CheckCircleIcon,
    tip: "Use the envelope method for cash budgeting categories",
    category: "Budgeting"
  },
  {
    icon: CheckCircleIcon,
    tip: "Review all bank statements monthly for unauthorized charges",
    category: "Money Management"
  },
  {
    icon: CheckCircleIcon,
    tip: "Set up separate accounts for different savings goals",
    category: "Saving Strategy"
  },
  {
    icon: CheckCircleIcon,
    tip: "Negotiate better rates on insurance and utilities annually",
    category: "Cost Cutting"
  }
];

const commonMistakes = [
  {
    mistake: "Not Having an Emergency Fund",
    consequence: "Forced to use expensive credit during emergencies",
    solution: "Start with R500 and build gradually to 3-6 months of expenses"
  },
  {
    mistake: "Ignoring Small Expenses",
    consequence: "Small purchases add up to significant amounts",
    solution: "Track all expenses, even small ones like coffee and snacks"
  },
  {
    mistake: "Using Credit for Lifestyle",
    consequence: "Debt accumulation and interest payments",
    solution: "Only use credit for emergencies or planned major purchases"
  },
  {
    mistake: "Not Comparing Prices",
    consequence: "Overpaying for goods and services",
    solution: "Compare prices for purchases over R200, especially insurance and utilities"
  }
];

export default function FinancialTipsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <LightBulbIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Financial Tips & Money Management
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
              Practical financial advice to help you save more, spend smarter, 
              and build a stronger financial future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-green-600 hover:bg-gray-50">
                Start Your Financial Journey
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-green-600">
                <Link href="/education">Explore All Topics</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tip Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Essential Financial Tips
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Master these fundamental areas to take control of your finances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {tipCategories.map((category, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-10 h-10 bg-${category.color}-100 rounded-full flex items-center justify-center`}>
                    <category.icon className={`w-5 h-5 text-${category.color}-600`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
                    <p className="text-gray-600 text-sm">{category.description}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {category.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Week Challenge */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              4-Week Financial Improvement Challenge
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Transform your finances in just one month with these weekly action steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {weeklyTips.map((week, index) => (
              <Card key={index} className="p-6 text-center" variant="elevated">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{week.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{week.description}</p>
                <div className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded mb-3">
                  {week.difficulty}
                </div>
                <p className="text-xs text-gray-500 italic">{week.action}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Daily Tips */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quick Daily Tips
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple actions you can take today to improve your financial situation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {quickTips.map((tip, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-start space-x-3">
                  <tip.icon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-700 mb-2">{tip.tip}</p>
                    <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {tip.category}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Avoid These Common Financial Mistakes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn from others' mistakes and protect your financial future.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {commonMistakes.map((item, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-start space-x-4">
                  <ExclamationTriangleIcon className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.mistake}</h3>
                    <p className="text-gray-600 mb-3">
                      <strong>Why it's costly:</strong> {item.consequence}
                    </p>
                    <p className="text-green-700">
                      <strong>Solution:</strong> {item.solution}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Resources */}
      <section className="py-16 bg-green-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Take Action?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Use our free tools and resources to put these financial tips into practice.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 text-center">
                <CalculatorIcon className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Budget Calculator</h3>
                <p className="text-gray-600 text-sm mb-3">Plan your monthly budget</p>
                <Button size="sm" variant="outline">
                  <Link href="/calculator">Use Calculator</Link>
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <BookOpenIcon className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Budgeting Guide</h3>
                <p className="text-gray-600 text-sm mb-3">Complete budgeting tutorial</p>
                <Button size="sm" variant="outline">
                  <Link href="/education/budgeting">Learn More</Link>
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <ShieldCheckIcon className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Emergency Planning</h3>
                <p className="text-gray-600 text-sm mb-3">Build your safety net</p>
                <Button size="sm" variant="outline">
                  <Link href="/education/emergency">Get Started</Link>
                </Button>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-green-600 hover:bg-gray-50">
                <Link href="/education">Explore All Education</Link>
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-green-600">
                Download Financial Checklist
              </Button>
            </div>

            <p className="text-sm text-green-200 mt-6">
              Free resources • Expert advice • Practical tools for South Africans
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
