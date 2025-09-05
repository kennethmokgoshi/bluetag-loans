import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CheckCircleIcon,
  LightBulbIcon,
  DocumentTextIcon,
  TrophyIcon,
  HeartIcon,
  HomeIcon,
  WrenchScrewdriverIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Emergency Financial Planning Guide | BlueTag Loans Education",
  description: "Learn how to build an emergency fund, prepare for financial emergencies, and create a solid financial safety net. Expert emergency planning tips for South Africans.",
  keywords: "emergency fund, financial planning, emergency savings, financial safety net, emergency preparedness, financial security South Africa",
  openGraph: {
    title: "Emergency Financial Planning Guide - BlueTag Loans",
    description: "Learn how to build an emergency fund and prepare for financial emergencies. Expert planning tips for South Africans.",
    type: "website",
    url: "https://bluetagloans.co.za/education/emergency",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emergency Financial Planning Guide",
    description: "Learn how to build an emergency fund and prepare for financial emergencies.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/education/emergency",
  },
};

const emergencyTypes = [
  {
    type: "Medical Emergency",
    icon: HeartIcon,
    description: "Unexpected medical expenses or health crises",
    examples: ["Hospital bills", "Emergency surgery", "Chronic illness treatment", "Prescription medications"],
    averageCost: "R5,000 - R50,000+",
    urgency: "Immediate",
    color: "red"
  },
  {
    type: "Job Loss",
    icon: ExclamationTriangleIcon,
    description: "Sudden unemployment or reduced income",
    examples: ["Company retrenchment", "Business closure", "Reduced working hours", "Contract termination"],
    averageCost: "3-6 months expenses",
    urgency: "Ongoing",
    color: "amber"
  },
  {
    type: "Home Repairs",
    icon: HomeIcon,
    description: "Urgent home maintenance and repairs",
    examples: ["Roof leaks", "Plumbing issues", "Electrical problems", "Appliance breakdown"],
    averageCost: "R2,000 - R20,000",
    urgency: "Within days",
    color: "blue"
  },
  {
    type: "Vehicle Breakdown",
    icon: WrenchScrewdriverIcon,
    description: "Car repairs and transportation emergencies",
    examples: ["Engine failure", "Accident repairs", "Transmission issues", "Tire replacement"],
    averageCost: "R1,500 - R15,000",
    urgency: "Same day",
    color: "green"
  },
  {
    type: "Family Emergency",
    icon: AcademicCapIcon,
    description: "Unexpected family expenses or crises",
    examples: ["School fees", "Family member support", "Emergency travel", "Legal expenses"],
    averageCost: "R3,000 - R25,000",
    urgency: "Within week",
    color: "purple"
  }
];

const emergencyFundSteps = [
  {
    step: 1,
    title: "Set Your Target",
    description: "Calculate how much you need for 3-6 months of expenses",
    timeframe: "1 week",
    actions: [
      "List all monthly expenses (rent, food, utilities, transport)",
      "Multiply by 3-6 months for your target amount",
      "Start with a smaller goal if the target seems overwhelming",
      "Write down your target and deadline"
    ]
  },
  {
    step: 2,
    title: "Choose the Right Account",
    description: "Open a separate, easily accessible savings account",
    timeframe: "1 day",
    actions: [
      "Research high-interest savings accounts",
      "Choose an account with no monthly fees",
      "Ensure easy access without penalties",
      "Keep it separate from your regular savings"
    ]
  },
  {
    step: 3,
    title: "Start Small",
    description: "Begin with whatever amount you can afford",
    timeframe: "Immediate",
    actions: [
      "Start with R500 if that's all you can manage",
      "Set up automatic transfers on payday",
      "Save any unexpected money (bonuses, refunds)",
      "Celebrate small milestones to stay motivated"
    ]
  },
  {
    step: 4,
    title: "Build Consistently",
    description: "Add to your fund regularly until you reach your target",
    timeframe: "6-12 months",
    actions: [
      "Automate savings to make it effortless",
      "Increase contributions when possible",
      "Use windfalls to boost your fund",
      "Review and adjust your target as needed"
    ]
  }
];

const savingStrategies = [
  {
    strategy: "Pay Yourself First",
    description: "Save money immediately when you receive income",
    howTo: "Transfer savings before paying any bills or expenses",
    benefit: "Ensures you save before money is spent elsewhere",
    difficulty: "Easy"
  },
  {
    strategy: "Automate Everything",
    description: "Set up automatic transfers to your emergency fund",
    howTo: "Schedule transfers for the day after payday",
    benefit: "Removes the temptation to skip saving",
    difficulty: "Easy"
  },
  {
    strategy: "Round-Up Savings",
    description: "Round up purchases and save the difference",
    howTo: "Use apps or manually round up and transfer difference",
    benefit: "Saves small amounts that add up over time",
    difficulty: "Easy"
  },
  {
    strategy: "Side Hustle Savings",
    description: "Use extra income specifically for emergency fund",
    howTo: "Freelance, sell items, or take on part-time work",
    benefit: "Accelerates emergency fund building",
    difficulty: "Medium"
  },
  {
    strategy: "Expense Reduction",
    description: "Cut unnecessary expenses and save the difference",
    howTo: "Cancel subscriptions, eat out less, find cheaper alternatives",
    benefit: "Frees up money for emergency savings",
    difficulty: "Medium"
  },
  {
    strategy: "Windfall Allocation",
    description: "Put unexpected money directly into emergency fund",
    howTo: "Save tax refunds, bonuses, gifts, or found money",
    benefit: "Quickly boosts your emergency fund",
    difficulty: "Easy"
  }
];

const emergencyPlan = [
  {
    phase: "Before Emergency",
    title: "Prevention & Preparation",
    actions: [
      "Build emergency fund of 3-6 months expenses",
      "Review and update insurance coverage",
      "Create list of emergency contacts",
      "Keep important documents accessible",
      "Maintain good credit for emergency borrowing"
    ],
    color: "green"
  },
  {
    phase: "During Emergency",
    title: "Immediate Response",
    actions: [
      "Assess the situation and prioritize needs",
      "Use emergency fund for immediate expenses",
      "Contact insurance companies if applicable",
      "Seek help from family or friends if needed",
      "Document all expenses for records"
    ],
    color: "amber"
  },
  {
    phase: "After Emergency",
    title: "Recovery & Rebuilding",
    actions: [
      "Replenish emergency fund as soon as possible",
      "Review what worked and what didn't",
      "Update emergency plan based on experience",
      "Consider increasing emergency fund target",
      "Seek professional advice if needed"
    ],
    color: "blue"
  }
];

const commonMistakes = [
  {
    mistake: "Not Starting Because the Goal Seems Too Big",
    solution: "Start with any amount, even R100 per month"
  },
  {
    mistake: "Using Emergency Fund for Non-Emergencies",
    solution: "Define what constitutes a true emergency beforehand"
  },
  {
    mistake: "Keeping Emergency Fund in Low-Interest Account",
    solution: "Choose high-interest savings account to grow your fund"
  },
  {
    mistake: "Not Replenishing After Use",
    solution: "Make rebuilding emergency fund a top priority"
  },
  {
    mistake: "Having Only One Emergency Plan",
    solution: "Prepare for different types of emergencies"
  }
];

export default function EmergencyPlanningPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <ShieldCheckIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Emergency Financial Planning
            </h1>
            <p className="text-xl md:text-2xl text-red-100 mb-8 max-w-3xl mx-auto">
              Build a financial safety net to protect yourself and your family 
              from unexpected expenses and financial emergencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-red-600 hover:bg-gray-50">
                Start Emergency Fund
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-red-600">
                <Link href="/calculator">Calculate Your Target</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Types */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Common Financial Emergencies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Understanding potential emergencies helps you prepare better and build an appropriate safety net.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {emergencyTypes.map((emergency, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-10 h-10 bg-${emergency.color}-100 rounded-full flex items-center justify-center`}>
                    <emergency.icon className={`w-5 h-5 text-${emergency.color}-600`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{emergency.type}</h3>
                </div>
                <p className="text-gray-600 mb-4">{emergency.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-1">Common Examples:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {emergency.examples.map((example, idx) => (
                        <li key={idx}>• {example}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex justify-between text-xs">
                    <span className="text-blue-600 font-medium">{emergency.averageCost}</span>
                    <span className={`text-${emergency.color}-600 font-medium`}>{emergency.urgency}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Fund Steps */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How to Build Your Emergency Fund
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these four steps to build a solid financial safety net.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {emergencyFundSteps.map((step, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                      <span className="text-sm text-red-600 bg-red-100 px-2 py-1 rounded">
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

      {/* Saving Strategies */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Emergency Fund Saving Strategies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the strategies that work best for your situation and income.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {savingStrategies.map((strategy, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{strategy.strategy}</h3>
                  <span className={`text-xs px-2 py-1 rounded ${
                    strategy.difficulty === 'Easy' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {strategy.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{strategy.description}</p>
                <div className="space-y-2">
                  <div>
                    <span className="text-xs font-medium text-gray-900">How to:</span>
                    <p className="text-xs text-gray-600">{strategy.howTo}</p>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-900">Benefit:</span>
                    <p className="text-xs text-gray-600">{strategy.benefit}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Action Plan */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Emergency Action Plan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Know what to do before, during, and after a financial emergency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {emergencyPlan.map((phase, index) => (
              <Card key={index} className={`p-6 border-l-4 border-${phase.color}-500`} variant="elevated">
                <h3 className={`text-lg font-semibold text-${phase.color}-700 mb-2`}>{phase.phase}</h3>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{phase.title}</h4>
                <ul className="space-y-3">
                  {phase.actions.map((action, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircleIcon className={`w-4 h-4 text-${phase.color}-500 flex-shrink-0 mt-0.5`} />
                      <span className="text-sm text-gray-700">{action}</span>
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
              Avoid These Emergency Planning Mistakes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn from common mistakes to build a more effective emergency plan.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {commonMistakes.map((mistake, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-start space-x-4">
                  <ExclamationTriangleIcon className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{mistake.mistake}</h3>
                    <p className="text-green-700">
                      <strong>Solution:</strong> {mistake.solution}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-red-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Building Your Safety Net Today
            </h2>
            <p className="text-xl text-red-100 mb-8">
              Don't wait for an emergency to happen. Start building your financial protection now.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 text-center">
                <CurrencyDollarIcon className="w-8 h-8 text-red-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Emergency Calculator</h3>
                <p className="text-gray-600 text-sm mb-3">Calculate your target amount</p>
                <Button size="sm" variant="outline">
                  <Link href="/calculator">Calculate Now</Link>
                </Button>
              </Card>
              
              <Card className="p-6 text-center">
                <DocumentTextIcon className="w-8 h-8 text-red-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Emergency Checklist</h3>
                <p className="text-gray-600 text-sm mb-3">Download planning guide</p>
                <Button size="sm" variant="outline">
                  Download Guide
                </Button>
              </Card>
              
              <Card className="p-6 text-center">
                <LightBulbIcon className="w-8 h-8 text-red-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Financial Tips</h3>
                <p className="text-gray-600 text-sm mb-3">More money management tips</p>
                <Button size="sm" variant="outline">
                  <Link href="/education/tips">Get Tips</Link>
                </Button>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-red-600 hover:bg-gray-50">
                <Link href="/education">Explore All Education</Link>
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-red-600">
                Get Emergency Loan Help
              </Button>
            </div>
            
            <p className="text-sm text-red-200 mt-6">
              Free resources • Expert guidance • Build your financial security
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
