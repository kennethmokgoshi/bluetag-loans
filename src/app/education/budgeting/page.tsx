import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  CalculatorIcon,
  ChartPieIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  LightBulbIcon,
  DocumentTextIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Complete Budgeting Guide - How to Budget Money | BlueTag Loans",
  description: "Learn how to create and manage a budget that works. Step-by-step budgeting guide with templates, tips, and strategies for South Africans.",
  keywords: "budgeting guide South Africa, how to budget, monthly budget, 50/30/20 rule, budget template, money management",
  openGraph: {
    title: "Complete Budgeting Guide - BlueTag Loans",
    description: "Learn how to create and manage a budget that works. Step-by-step guide with templates and tips.",
    type: "website",
    url: "https://bluetagloans.co.za/education/budgeting",
  },
  twitter: {
    card: "summary_large_image",
    title: "Complete Budgeting Guide",
    description: "Learn how to create and manage a budget that works. Step-by-step guide with templates and tips.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/education/budgeting",
  },
};

const budgetingSteps = [
  {
    step: 1,
    title: "Calculate Your Income",
    description: "Add up all sources of monthly income after tax",
    details: [
      "Include salary, freelance work, rental income",
      "Use net income (after tax and deductions)",
      "Include regular bonuses or commissions",
      "Don't include irregular or uncertain income"
    ],
    icon: CurrencyDollarIcon
  },
  {
    step: 2,
    title: "Track Your Expenses",
    description: "Record all spending for at least one month",
    details: [
      "Use bank statements and receipts",
      "Include cash purchases and small expenses",
      "Categorize expenses (housing, food, transport, etc.)",
      "Use apps or spreadsheets to track"
    ],
    icon: DocumentTextIcon
  },
  {
    step: 3,
    title: "Categorize Expenses",
    description: "Separate needs from wants and identify savings",
    details: [
      "Needs: rent, groceries, utilities, transport",
      "Wants: entertainment, dining out, subscriptions",
      "Savings: emergency fund, retirement, goals",
      "Debt payments: loans, credit cards"
    ],
    icon: ChartPieIcon
  },
  {
    step: 4,
    title: "Apply the 50/30/20 Rule",
    description: "Allocate income: 50% needs, 30% wants, 20% savings",
    details: [
      "50% for essential needs and fixed expenses",
      "30% for discretionary spending and wants",
      "20% for savings and debt repayment",
      "Adjust percentages based on your situation"
    ],
    icon: CalculatorIcon
  },
  {
    step: 5,
    title: "Create Your Budget",
    description: "Set spending limits for each category",
    details: [
      "Use your income and expense analysis",
      "Set realistic limits for each category",
      "Include a small buffer for unexpected expenses",
      "Write it down or use budgeting software"
    ],
    icon: DocumentTextIcon
  },
  {
    step: 6,
    title: "Monitor and Adjust",
    description: "Review monthly and make necessary changes",
    details: [
      "Compare actual spending to budget",
      "Identify areas where you overspent",
      "Adjust categories that were unrealistic",
      "Celebrate when you stay on track"
    ],
    icon: TrophyIcon
  }
];

const budgetMethods = [
  {
    name: "50/30/20 Rule",
    description: "Simple percentage-based budgeting method",
    bestFor: "Beginners and steady income earners",
    pros: ["Easy to understand", "Flexible", "Ensures savings"],
    cons: ["May not work for very low incomes", "Less detailed tracking"]
  },
  {
    name: "Zero-Based Budget",
    description: "Every rand is assigned a purpose until income minus expenses equals zero",
    bestFor: "People who want detailed control",
    pros: ["Very detailed", "Maximizes money efficiency", "Great for debt payoff"],
    cons: ["Time-consuming", "Can be overwhelming", "Requires discipline"]
  },
  {
    name: "Envelope Method",
    description: "Cash is divided into envelopes for different spending categories",
    bestFor: "People who overspend with cards",
    pros: ["Prevents overspending", "Visual and tangible", "Simple to understand"],
    cons: ["Inconvenient for online purchases", "Safety concerns with cash", "Limited flexibility"]
  },
  {
    name: "Pay Yourself First",
    description: "Save money immediately when you receive income, then budget the rest",
    bestFor: "People who struggle to save",
    pros: ["Prioritizes savings", "Builds wealth", "Simple concept"],
    cons: ["May leave insufficient funds for expenses", "Requires income stability"]
  }
];

const budgetCategories = [
  {
    category: "Housing (25-30%)",
    items: ["Rent/Bond payment", "Property taxes", "Home insurance", "Utilities", "Maintenance"]
  },
  {
    category: "Transportation (10-15%)",
    items: ["Car payment", "Fuel", "Insurance", "Maintenance", "Public transport"]
  },
  {
    category: "Food (10-15%)",
    items: ["Groceries", "Dining out", "Work lunches", "Snacks", "Special occasions"]
  },
  {
    category: "Savings (20%)",
    items: ["Emergency fund", "Retirement", "Short-term goals", "Investments", "Education fund"]
  },
  {
    category: "Personal (5-10%)",
    items: ["Clothing", "Personal care", "Entertainment", "Hobbies", "Subscriptions"]
  },
  {
    category: "Debt (5-10%)",
    items: ["Credit cards", "Personal loans", "Student loans", "Other debt", "Extra payments"]
  }
];

const commonMistakes = [
  {
    mistake: "Being Too Restrictive",
    problem: "Setting unrealistic limits that are impossible to maintain",
    solution: "Start with realistic goals and gradually improve your spending habits"
  },
  {
    mistake: "Forgetting Irregular Expenses",
    problem: "Not budgeting for annual or quarterly expenses like insurance",
    solution: "Calculate annual expenses and set aside money monthly for these costs"
  },
  {
    mistake: "Not Tracking Small Expenses",
    problem: "Ignoring small purchases that add up to significant amounts",
    solution: "Track all expenses, no matter how small, for at least one month"
  },
  {
    mistake: "Giving Up After One Bad Month",
    problem: "Abandoning the budget after overspending in one category",
    solution: "View budgeting as a learning process and adjust as needed"
  }
];

export default function BudgetingGuidePage() {
  console.log('Budgeting page loaded'); // Debug log
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <CalculatorIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Complete Budgeting Guide
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Learn how to create and manage a budget that actually works. 
              Take control of your money with our step-by-step guide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
                Start Your Budget Today
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                <Link href="/calculator">Use Budget Calculator</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Budget */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Budgeting Matters
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-6 text-center" variant="elevated">
                <TrophyIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Achieve Goals</h3>
                <p className="text-gray-600 text-sm">Turn financial dreams into achievable plans with clear targets and timelines.</p>
              </Card>
              <Card className="p-6 text-center" variant="elevated">
                <ExclamationTriangleIcon className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Avoid Debt</h3>
                <p className="text-gray-600 text-sm">Prevent overspending and reduce reliance on credit cards and loans.</p>
              </Card>
              <Card className="p-6 text-center" variant="elevated">
                <LightBulbIcon className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Reduce Stress</h3>
                <p className="text-gray-600 text-sm">Gain peace of mind knowing exactly where your money goes each month.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Guide */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              6 Steps to Create Your Budget
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow this proven process to build a budget that works for your lifestyle.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {budgetingSteps.map((step, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 mb-4">{step.description}</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Budget Methods */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Budgeting Method
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Different methods work for different people. Find the one that fits your lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {budgetMethods.map((method, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{method.name}</h3>
                <p className="text-gray-600 mb-3">{method.description}</p>
                <p className="text-sm text-blue-600 mb-4">
                  <strong>Best for:</strong> {method.bestFor}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-semibold text-green-700 mb-2">Pros:</h4>
                    <ul className="space-y-1">
                      {method.pros.map((pro, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-center">
                          <CheckCircleIcon className="w-3 h-3 text-green-500 mr-1" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-red-700 mb-2">Cons:</h4>
                    <ul className="space-y-1">
                      {method.cons.map((con, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-center">
                          <ExclamationTriangleIcon className="w-3 h-3 text-amber-500 mr-1" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Budget Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Budget Categories & Guidelines
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Recommended spending percentages for different categories of your budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {budgetCategories.map((category, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h3>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <CheckCircleIcon className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Avoid These Budgeting Mistakes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn from common pitfalls to make your budgeting journey successful.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {commonMistakes.map((mistake, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-start space-x-4">
                  <ExclamationTriangleIcon className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{mistake.mistake}</h3>
                    <p className="text-gray-600 mb-3">
                      <strong>The Problem:</strong> {mistake.problem}
                    </p>
                    <p className="text-green-700">
                      <strong>The Solution:</strong> {mistake.solution}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your Budgeting Journey Today
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Take control of your finances with our free budgeting tools and resources.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 text-center">
                <CalculatorIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Budget Calculator</h3>
                <p className="text-gray-600 text-sm mb-3">Interactive budgeting tool</p>
                <Button size="sm" variant="outline">
                  <Link href="/calculator">Start Calculator</Link>
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <DocumentTextIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Budget Template</h3>
                <p className="text-gray-600 text-sm mb-3">Free downloadable template</p>
                <Button size="sm" variant="outline">
                  Download Template
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <LightBulbIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">More Tips</h3>
                <p className="text-gray-600 text-sm mb-3">Additional financial advice</p>
                <Button size="sm" variant="outline">
                  <Link href="/education/tips">View Tips</Link>
                </Button>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/education">Explore All Education</Link>
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                Get Personal Budget Help
              </Button>
            </div>

            <p className="text-sm text-blue-200 mt-6">
              Free resources • Expert guidance • Practical tools for South Africans
            </p>
          </div>
        </div>
      </section>

      {/* Budget Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Budget Categories & Guidelines
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Recommended spending percentages for different categories of your budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {budgetCategories.map((category, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h3>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <CheckCircleIcon className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Avoid These Budgeting Mistakes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn from common pitfalls to make your budgeting journey successful.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {commonMistakes.map((mistake, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-start space-x-4">
                  <ExclamationTriangleIcon className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{mistake.mistake}</h3>
                    <p className="text-gray-600 mb-3">
                      <strong>The Problem:</strong> {mistake.problem}
                    </p>
                    <p className="text-green-700">
                      <strong>The Solution:</strong> {mistake.solution}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your Budgeting Journey Today
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Take control of your finances with our free budgeting tools and resources.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 text-center">
                <CalculatorIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Budget Calculator</h3>
                <p className="text-gray-600 text-sm mb-3">Interactive budgeting tool</p>
                <Button size="sm" variant="outline">
                  <Link href="/calculator">Start Calculator</Link>
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <DocumentTextIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Budget Template</h3>
                <p className="text-gray-600 text-sm mb-3">Free downloadable template</p>
                <Button size="sm" variant="outline">
                  Download Template
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <LightBulbIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">More Tips</h3>
                <p className="text-gray-600 text-sm mb-3">Additional financial advice</p>
                <Button size="sm" variant="outline">
                  <Link href="/education/tips">View Tips</Link>
                </Button>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/education">Explore All Education</Link>
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                Get Personal Budget Help
              </Button>
            </div>

            <p className="text-sm text-blue-200 mt-6">
              Free resources • Expert guidance • Practical tools for South Africans
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
