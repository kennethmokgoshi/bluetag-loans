import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  ChartBarIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  TrophyIcon,
  ClockIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  LightBulbIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Credit Health Guide - Improve Your Credit Score | BlueTag Loans",
  description: "Learn how to improve your credit score, understand credit reports, and maintain good credit health. Expert tips for South Africans to build better credit.",
  keywords: "credit score South Africa, credit report, improve credit, credit health, credit bureau, credit history, financial health",
  openGraph: {
    title: "Credit Health Guide - BlueTag Loans",
    description: "Learn how to improve your credit score and maintain good credit health. Expert tips for South Africans.",
    type: "website",
    url: "https://bluetagloans.co.za/education/credit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Credit Health Guide",
    description: "Learn how to improve your credit score and maintain good credit health.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/education/credit",
  },
};

const creditFactors = [
  {
    factor: "Payment History",
    weight: "35%",
    description: "Your track record of making payments on time",
    tips: [
      "Pay all bills on time, every time",
      "Set up automatic payments for recurring bills",
      "Pay at least the minimum amount due",
      "Contact creditors if you're struggling to pay"
    ],
    icon: ClockIcon,
    color: "red"
  },
  {
    factor: "Credit Utilization",
    weight: "30%",
    description: "How much credit you're using vs. available credit",
    tips: [
      "Keep credit card balances below 30% of limit",
      "Aim for under 10% utilization for best scores",
      "Pay down existing debt",
      "Don't close old credit cards"
    ],
    icon: ChartBarIcon,
    color: "blue"
  },
  {
    factor: "Credit History Length",
    weight: "15%",
    description: "How long you've been using credit",
    tips: [
      "Keep old accounts open",
      "Don't close your first credit card",
      "Be patient - good credit takes time",
      "Start building credit early"
    ],
    icon: DocumentTextIcon,
    color: "green"
  },
  {
    factor: "Credit Mix",
    weight: "10%",
    description: "Variety of credit types you manage",
    tips: [
      "Have a mix of credit cards and loans",
      "Don't open accounts just for variety",
      "Manage different types responsibly",
      "Focus on payment history first"
    ],
    icon: TrophyIcon,
    color: "purple"
  },
  {
    factor: "New Credit",
    weight: "10%",
    description: "Recent credit inquiries and new accounts",
    tips: [
      "Limit credit applications",
      "Space out credit applications",
      "Shop for loans within 14-45 days",
      "Avoid unnecessary credit checks"
    ],
    icon: ExclamationTriangleIcon,
    color: "amber"
  }
];

const creditScoreRanges = [
  {
    range: "300-579",
    category: "Poor",
    description: "Significant credit challenges",
    impact: "Very difficult to get approved for credit",
    color: "red",
    advice: "Focus on paying bills on time and reducing debt"
  },
  {
    range: "580-669",
    category: "Fair",
    description: "Below average credit history",
    impact: "May qualify for some credit with higher rates",
    color: "orange",
    advice: "Work on improving payment history and reducing balances"
  },
  {
    range: "670-739",
    category: "Good",
    description: "Near or slightly above average",
    impact: "Likely to qualify for credit at reasonable rates",
    color: "yellow",
    advice: "Continue good habits and work toward excellent credit"
  },
  {
    range: "740-799",
    category: "Very Good",
    description: "Above average credit history",
    impact: "Qualify for better interest rates",
    color: "blue",
    advice: "Maintain current habits and optimize credit utilization"
  },
  {
    range: "800-850",
    category: "Excellent",
    description: "Exceptional credit history",
    impact: "Qualify for best rates and terms",
    color: "green",
    advice: "Maintain excellent habits and enjoy the benefits"
  }
];

const improvementSteps = [
  {
    step: 1,
    title: "Get Your Credit Report",
    description: "Obtain free credit reports from all major bureaus",
    timeframe: "Immediate",
    actions: [
      "Request reports from TransUnion, Experian, and Compuscore",
      "Review all information for accuracy",
      "Note any errors or discrepancies",
      "Check for fraudulent accounts"
    ]
  },
  {
    step: 2,
    title: "Dispute Errors",
    description: "Challenge any incorrect information on your reports",
    timeframe: "30-60 days",
    actions: [
      "File disputes with credit bureaus",
      "Provide supporting documentation",
      "Follow up on dispute status",
      "Keep records of all communications"
    ]
  },
  {
    step: 3,
    title: "Pay Down Debt",
    description: "Reduce credit card balances and other debt",
    timeframe: "3-6 months",
    actions: [
      "List all debts from highest to lowest interest",
      "Pay minimums on all accounts",
      "Put extra money toward highest interest debt",
      "Consider debt consolidation if beneficial"
    ]
  },
  {
    step: 4,
    title: "Establish Good Habits",
    description: "Create sustainable credit management practices",
    timeframe: "Ongoing",
    actions: [
      "Set up automatic payments",
      "Monitor credit regularly",
      "Keep old accounts open",
      "Use credit responsibly"
    ]
  }
];

const commonMistakes = [
  {
    mistake: "Making Late Payments",
    impact: "Severely damages credit score",
    solution: "Set up automatic payments and payment reminders"
  },
  {
    mistake: "Maxing Out Credit Cards",
    impact: "High utilization hurts credit score",
    solution: "Keep balances below 30% of credit limit"
  },
  {
    mistake: "Closing Old Credit Cards",
    impact: "Reduces credit history length",
    solution: "Keep old accounts open, even if unused"
  },
  {
    mistake: "Applying for Too Much Credit",
    impact: "Multiple inquiries lower credit score",
    solution: "Space out credit applications and only apply when needed"
  },
  {
    mistake: "Ignoring Credit Reports",
    impact: "Errors and fraud go unnoticed",
    solution: "Check credit reports regularly and dispute errors"
  },
  {
    mistake: "Co-signing Without Understanding",
    impact: "Responsible for others' debt",
    solution: "Understand risks before co-signing any loans"
  }
];

export default function CreditHealthPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <ChartBarIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Credit Health Guide
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Understand, monitor, and improve your credit score. 
              Build a strong credit foundation for better financial opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
                Check Your Credit Score
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                <Link href="/education">Explore All Education</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Credit Score Ranges */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Understanding Credit Score Ranges
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Credit scores in South Africa typically range from 300 to 850. Here's what each range means.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {creditScoreRanges.map((range, index) => (
              <Card key={index} className={`p-4 text-center border-l-4 border-${range.color}-500`} variant="elevated">
                <div className={`text-2xl font-bold text-${range.color}-600 mb-2`}>
                  {range.range}
                </div>
                <div className={`text-sm font-semibold text-${range.color}-700 mb-2`}>
                  {range.category}
                </div>
                <p className="text-xs text-gray-600 mb-3">{range.description}</p>
                <p className="text-xs text-gray-500 mb-3">{range.impact}</p>
                <p className="text-xs font-medium text-gray-700">{range.advice}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Credit Score Factors */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Affects Your Credit Score
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Five key factors determine your credit score. Understanding these helps you improve your credit health.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {creditFactors.map((factor, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-10 h-10 bg-${factor.color}-100 rounded-full flex items-center justify-center`}>
                    <factor.icon className={`w-5 h-5 text-${factor.color}-600`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{factor.factor}</h3>
                    <span className={`text-sm font-medium text-${factor.color}-600`}>{factor.weight}</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{factor.description}</p>
                <ul className="space-y-2">
                  {factor.tips.map((tip, idx) => (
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

      {/* Improvement Steps */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              4 Steps to Improve Your Credit
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow this proven process to build and maintain excellent credit health.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {improvementSteps.map((step, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                      <span className="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded">
                        {step.timeframe}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{step.description}</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {step.actions.map((action, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">{action}</span>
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

      {/* Common Mistakes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Avoid These Credit Mistakes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn from common credit mistakes that can damage your credit score.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {commonMistakes.map((mistake, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-start space-x-3 mb-4">
                  <ExclamationTriangleIcon className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <h3 className="text-lg font-semibold text-gray-900">{mistake.mistake}</h3>
                </div>
                <p className="text-gray-600 mb-3">
                  <strong>Impact:</strong> {mistake.impact}
                </p>
                <p className="text-green-700">
                  <strong>Solution:</strong> {mistake.solution}
                </p>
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
              Start Improving Your Credit Today
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Take control of your credit health with our tools and resources.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 text-center">
                <ArrowTrendingUpIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Credit Monitoring</h3>
                <p className="text-gray-600 text-sm mb-3">Track your credit score</p>
                <Button size="sm" variant="outline">
                  Get Started
                </Button>
              </Card>
              
              <Card className="p-6 text-center">
                <DocumentTextIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Credit Report</h3>
                <p className="text-gray-600 text-sm mb-3">Get your free credit report</p>
                <Button size="sm" variant="outline">
                  Download Report
                </Button>
              </Card>
              
              <Card className="p-6 text-center">
                <LightBulbIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Credit Tips</h3>
                <p className="text-gray-600 text-sm mb-3">Personalized advice</p>
                <Button size="sm" variant="outline">
                  <Link href="/education/tips">Get Tips</Link>
                </Button>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/education">Explore All Education</Link>
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                Contact Credit Specialist
              </Button>
            </div>
            
            <p className="text-sm text-blue-200 mt-6">
              Free resources • Expert guidance • Improve your financial future
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
