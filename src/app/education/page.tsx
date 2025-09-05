import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  AcademicCapIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  LightBulbIcon,
  BookOpenIcon,
  CalculatorIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Financial Education Hub - Money Management Tips | BlueTag Loans",
  description: "Learn essential financial skills with our free education resources. Budgeting tips, credit health, emergency planning, and responsible borrowing guides.",
  keywords: "financial education, budgeting tips, credit health, emergency planning, money management, financial literacy, South Africa financial tips",
  openGraph: {
    title: "Financial Education Hub - BlueTag Loans",
    description: "Free financial education resources to help you manage money better. Budgeting, credit health, and emergency planning guides.",
    type: "website",
    url: "https://bluetagloans.co.za/education",
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Education Hub - BlueTag Loans",
    description: "Free financial education resources to help you manage money better.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/education",
  },
};

const educationCategories = [
  {
    icon: CurrencyDollarIcon,
    title: "Budgeting Basics",
    description: "Learn how to create and stick to a budget that works for your lifestyle",
    topics: ["Creating your first budget", "50/30/20 rule", "Tracking expenses", "Saving strategies"],
    color: "blue",
    href: "/education/budgeting"
  },
  {
    icon: ChartBarIcon,
    title: "Credit Health",
    description: "Understand credit scores and how to improve your creditworthiness",
    topics: ["Understanding credit scores", "Improving credit rating", "Credit reports", "Debt management"],
    color: "green",
    href: "/education/credit"
  },
  {
    icon: ExclamationTriangleIcon,
    title: "Emergency Planning",
    description: "Build financial resilience for unexpected life events",
    topics: ["Emergency fund basics", "Insurance planning", "Financial safety nets", "Crisis management"],
    color: "amber",
    href: "/education/emergency"
  },
  {
    icon: LightBulbIcon,
    title: "Smart Borrowing",
    description: "Make informed decisions about loans and credit",
    topics: ["When to borrow", "Loan comparison", "Interest rates", "Responsible borrowing"],
    color: "purple",
    href: "/education/tips"
  }
];

const featuredArticles = [
  {
    title: "Building Your First Emergency Fund",
    description: "A step-by-step guide to creating a financial safety net that can help you avoid debt in emergencies.",
    readTime: "5 min read",
    category: "Emergency Planning",
    href: "/education/emergency"
  },
  {
    title: "Understanding Your Credit Score",
    description: "Learn what affects your credit score and practical steps to improve it over time.",
    readTime: "7 min read",
    category: "Credit Health",
    href: "/education/credit"
  },
  {
    title: "The 50/30/20 Budget Rule Explained",
    description: "Simple budgeting method that helps you balance needs, wants, and savings effectively.",
    readTime: "4 min read",
    category: "Budgeting",
    href: "/education/budgeting"
  },
  {
    title: "When Emergency Loans Make Sense",
    description: "Understanding when borrowing is the right choice and how to do it responsibly.",
    readTime: "6 min read",
    category: "Smart Borrowing",
    href: "/education/emergency"
  }
];

const quickTips = [
  {
    icon: CheckCircleIcon,
    tip: "Pay yourself first - save at least 10% of your income before spending on anything else"
  },
  {
    icon: CheckCircleIcon,
    tip: "Track every expense for one month to understand where your money really goes"
  },
  {
    icon: CheckCircleIcon,
    tip: "Build an emergency fund of 3-6 months of expenses to avoid debt in crises"
  },
  {
    icon: CheckCircleIcon,
    tip: "Check your credit report annually and dispute any errors you find"
  },
  {
    icon: CheckCircleIcon,
    tip: "Compare loan options and read all terms before borrowing money"
  },
  {
    icon: CheckCircleIcon,
    tip: "Automate savings and bill payments to avoid late fees and build consistency"
  }
];

const tools = [
  {
    icon: CalculatorIcon,
    title: "Budget Calculator",
    description: "Plan your monthly budget with our interactive calculator",
    href: "/calculator"
  },
  {
    icon: ChartBarIcon,
    title: "Debt Payoff Calculator",
    description: "See how quickly you can pay off your debts",
    href: "/calculator"
  },
  {
    icon: CurrencyDollarIcon,
    title: "Emergency Fund Calculator",
    description: "Calculate how much you need in your emergency fund",
    href: "/calculator"
  },
  {
    icon: ShieldCheckIcon,
    title: "Loan Comparison Tool",
    description: "Compare different loan options side by side",
    href: "/calculator"
  }
];

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <AcademicCapIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Financial Education Hub
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Empower yourself with financial knowledge. Learn budgeting, credit management, 
              and smart borrowing strategies to build a stronger financial future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary">
                Start Learning Today
              </Button>
              <Button size="xl" variant="primary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/calculator">Calculate Your Loan</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Education Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Learn by Topic
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose a topic that interests you and start building your financial knowledge today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {educationCategories.map((category, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer" variant="elevated">
                <div className={`mx-auto w-12 h-12 bg-${category.color}-100 rounded-full flex items-center justify-center mb-4`}>
                  <category.icon className={`w-6 h-6 text-${category.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{category.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                <ul className="space-y-1 mb-6">
                  {category.topics.map((topic, idx) => (
                    <li key={idx} className="text-xs text-gray-500 flex items-center">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                      {topic}
                    </li>
                  ))}
                </ul>
                <Button size="sm" variant="outline" className="w-full group">
                  <Link href={category.href} className="flex items-center justify-center">
                    Explore Topic
                    <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Articles
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start with these popular articles that cover essential financial topics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {featuredArticles.map((article, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer" variant="elevated">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{article.description}</p>
                <Button size="sm" variant="outline" className="group">
                  <Link href={article.href} className="flex items-center">
                    Read Article
                    <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Quick Financial Tips
              </h2>
              <p className="text-lg text-gray-600">
                Simple, actionable tips you can implement today to improve your financial health.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quickTips.map((tip, index) => (
                <Card key={index} className="p-4 flex items-start space-x-3">
                  <tip.icon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">{tip.tip}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Financial Tools */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Financial Tools & Calculators
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Use our free tools to plan your budget, calculate loan payments, and make informed financial decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {tools.map((tool, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <tool.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{tool.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
                <Button size="sm" variant="outline" className="w-full group">
                  <Link href={tool.href} className="flex items-center justify-center">
                    Use Tool
                    <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="flex justify-center mb-6">
              <BookOpenIcon className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Financially Informed
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get weekly financial tips, budgeting advice, and money management strategies
              delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button size="lg" variant="secondary" className="whitespace-nowrap">
                Subscribe Free
              </Button>
            </div>
            <p className="text-sm text-blue-200 mt-4">
              No spam, unsubscribe anytime. Your email is safe with us.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Need Emergency Funds?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              If you're facing a financial emergency, our responsible lending practices
              can help you get the funds you need quickly and transparently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="primary">
                Apply for Emergency Loan
              </Button>
              <Button size="xl" variant="outline">
                <Link href="/calculator">Calculate Loan Payment</Link>
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              Remember: Only borrow what you can afford to repay
            </p>
          </div>
        </div>
      </section>

      {/* Responsible Lending Notice */}
      <section className="py-12 bg-blue-50 border-t border-blue-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Financial Education Commitment
            </h3>
            <p className="text-sm text-blue-800">
              At BlueTag Loans, we believe that financial education is key to making informed borrowing decisions.
              Our educational resources are provided free of charge to help all South Africans build better
              financial habits and make smarter money choices.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
