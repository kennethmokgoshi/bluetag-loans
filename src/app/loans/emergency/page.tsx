import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  ClockIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PhoneIcon,
  DocumentTextIcon,
  BanknotesIcon,
  UserGroupIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Emergency Loans R1,000 - R15,000 | Same-Day Approval | BlueTag Loans",
  description: "Get emergency loans from R1,000 to R15,000 with same-day approval. NCR registered, transparent pricing, no hidden fees. Apply online in 3 minutes.",
  keywords: "emergency loans South Africa, quick cash loans, same day loans, urgent money, financial emergency, NCR registered loans, instant approval",
  openGraph: {
    title: "Emergency Loans - Same-Day Cash When You Need It Most",
    description: "Get R1,000 to R15,000 emergency loans with same-day approval. NCR registered, transparent pricing, no hidden fees.",
    type: "website",
    url: "https://bluetagloans.co.za/loans/emergency",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emergency Loans - Same-Day Cash",
    description: "Get R1,000 to R15,000 emergency loans with same-day approval. NCR registered, transparent pricing.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/loans/emergency",
  },
};

const loanFeatures = [
  {
    icon: CurrencyDollarIcon,
    title: "R1,000 - R15,000",
    description: "Flexible loan amounts to cover any emergency expense",
    highlight: "Loan Amount"
  },
  {
    icon: ClockIcon,
    title: "Same-Day Approval",
    description: "Get approved and funded within hours, not days",
    highlight: "Speed"
  },
  {
    icon: ShieldCheckIcon,
    title: "18% Interest Rate",
    description: "Competitive rates with complete transparency",
    highlight: "Fair Pricing"
  },
  {
    icon: CheckCircleIcon,
    title: "No Hidden Fees",
    description: "What you see is what you pay - guaranteed",
    highlight: "Transparency"
  }
];

const emergencyScenarios = [
  {
    scenario: "Medical Emergency",
    description: "Unexpected medical bills or urgent healthcare needs",
    amount: "R2,000 - R10,000",
    urgency: "Immediate"
  },
  {
    scenario: "Car Breakdown",
    description: "Vehicle repairs to get you back on the road",
    amount: "R1,500 - R8,000",
    urgency: "Same Day"
  },
  {
    scenario: "Home Repairs",
    description: "Urgent home maintenance or appliance replacement",
    amount: "R2,500 - R15,000",
    urgency: "Within 24hrs"
  },
  {
    scenario: "School Fees",
    description: "Education expenses that can't wait",
    amount: "R3,000 - R12,000",
    urgency: "Same Day"
  },
  {
    scenario: "Family Emergency",
    description: "Unexpected family expenses or travel costs",
    amount: "R1,000 - R10,000",
    urgency: "Immediate"
  },
  {
    scenario: "Utility Bills",
    description: "Avoid disconnection with emergency bill payments",
    amount: "R500 - R5,000",
    urgency: "Same Day"
  }
];

const applicationSteps = [
  {
    step: 1,
    title: "Apply Online",
    description: "Complete our secure 3-minute application form",
    time: "3 minutes",
    icon: DocumentTextIcon
  },
  {
    step: 2,
    title: "Instant Decision",
    description: "Get pre-approved instantly with final approval in 30 minutes",
    time: "30 minutes",
    icon: CheckCircleIcon
  },
  {
    step: 3,
    title: "Receive Funds",
    description: "Money transferred directly to your bank account",
    time: "Same day",
    icon: BanknotesIcon
  }
];

const requirements = [
  "South African citizen or permanent resident",
  "18 years or older",
  "Regular monthly income of R3,000+",
  "Valid South African bank account",
  "Valid ID document",
  "Proof of income (payslip or bank statement)"
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "Pretoria",
    rating: 5,
    comment: "BlueTag Loans saved me when my car broke down. Applied at 10 AM, had the money by 2 PM. Excellent service!",
    amount: "R4,500",
    purpose: "Car repairs"
  },
  {
    name: "David K.",
    location: "Johannesburg",
    rating: 5,
    comment: "Transparent pricing and fast approval. No hidden surprises. Highly recommend for emergencies.",
    amount: "R7,000",
    purpose: "Medical bills"
  },
  {
    name: "Priya P.",
    location: "Cape Town",
    rating: 5,
    comment: "Professional service and quick response. They really understand what an emergency means.",
    amount: "R2,800",
    purpose: "School fees"
  }
];

export default function EmergencyLoansPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <ExclamationTriangleIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Emergency Loans When You Need Them Most
            </h1>
            <p className="text-xl md:text-2xl text-red-100 mb-8 max-w-3xl mx-auto">
              Get R1,000 to R15,000 in emergency funding with same-day approval. 
              No hidden fees, transparent pricing, NCR registered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button size="xl" variant="secondary" className="bg-white text-red-600 hover:bg-gray-50">
                Apply for Emergency Loan
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-red-600">
                <Link href="/calculator">Calculate Loan Amount</Link>
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-red-100">
              <div className="flex items-center space-x-2">
                <ClockIcon className="w-5 h-5" />
                <span>Same-day approval</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="w-5 h-5" />
                <span>NCR Registered</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="w-5 h-5" />
                <span>No hidden fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Features */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Emergency Loan Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Designed specifically for financial emergencies with speed, transparency, and fairness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {loanFeatures.map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-red-600" />
                </div>
                <div className="text-sm font-medium text-red-600 mb-2">{feature.highlight}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Scenarios */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Common Emergency Situations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Life is unpredictable. We're here to help when unexpected expenses arise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {emergencyScenarios.map((scenario, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{scenario.scenario}</h3>
                  <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded">
                    {scenario.urgency}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{scenario.description}</p>
                <div className="text-blue-600 font-medium text-sm">{scenario.amount}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quick Application Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get emergency funds in 3 simple steps. Our streamlined process is designed for speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {applicationSteps.map((step, index) => (
              <Card key={index} className="text-center p-6 relative" variant="elevated">
                <div className="absolute top-4 right-4 bg-red-600 text-white text-sm font-bold rounded-full w-8 h-8 flex items-center justify-center">
                  {step.step}
                </div>
                <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <step.icon className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 mb-4">{step.description}</p>
                <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                  <ClockIcon className="w-4 h-4 mr-1" />
                  {step.time}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Simple Requirements
              </h2>
              <p className="text-lg text-gray-600">
                Basic requirements to qualify for emergency loans up to R15,000.
              </p>
            </div>

            <Card variant="elevated" className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  Check Your Eligibility
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real Customer Stories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how BlueTag Loans has helped South Africans during their financial emergencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                  <div className="flex items-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4 italic">"{testimonial.comment}"</p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Loan: {testimonial.amount}</span>
                  <span>{testimonial.purpose}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 bg-red-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="flex justify-center mb-6">
              <PhoneIcon className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Emergency Funds Right Now?
            </h2>
            <p className="text-xl text-red-100 mb-8">
              Don't let financial emergencies stress you out. Apply now and get the funds you need today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-red-600 hover:bg-gray-50">
                Apply for Emergency Loan
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-red-600">
                Call Emergency Line: 065 866 9404
              </Button>
            </div>
            <p className="text-sm text-red-200 mt-6">
              Available 24/7 for true emergencies • Same-day approval • NCR Registered
            </p>
          </div>
        </div>
      </section>

      {/* Responsible Lending Notice */}
      <section className="py-12 bg-blue-50 border-t border-blue-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Responsible Emergency Lending
            </h3>
            <p className="text-sm text-blue-800">
              Emergency loans should only be used for genuine emergencies. We are committed to responsible lending
              and will only approve loans that you can afford to repay. Please borrow responsibly and consider
              all your options before applying.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
