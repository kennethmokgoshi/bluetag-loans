import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  ClockIcon,
  DocumentCheckIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  PhoneIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "How It Works - Quick Emergency Loans in 3 Simple Steps | BlueTag Loans",
  description: "Learn how to get emergency loans from R1,000 to R15,000 in 3 simple steps. Same-day approval, transparent pricing, NCR registered. Apply online in minutes.",
  keywords: "how emergency loans work, loan application process, quick loans South Africa, same day approval, NCR registered loans, loan requirements, emergency cash",
  openGraph: {
    title: "How Emergency Loans Work - BlueTag Loans Process",
    description: "Get emergency loans in 3 simple steps. Same-day approval, transparent pricing, NCR registered. Learn our quick and secure loan process.",
    type: "website",
    url: "https://bluetagloans.co.za/how-it-works",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Emergency Loans Work - BlueTag Loans",
    description: "Get emergency loans in 3 simple steps. Same-day approval, transparent pricing, NCR registered.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/how-it-works",
  },
};

const steps = [
  {
    id: 1,
    title: "Apply Online",
    description: "Complete our simple 3-minute application form with your basic details and loan requirements.",
    icon: DocumentCheckIcon,
    details: [
      "No paperwork required",
      "Secure online application",
      "Takes only 3 minutes",
      "Available 24/7"
    ],
    time: "3 minutes"
  },
  {
    id: 2,
    title: "Get Approved",
    description: "Receive instant pre-approval and final approval within 30 minutes during business hours.",
    icon: CheckCircleIcon,
    details: [
      "Instant pre-approval",
      "Final approval in 30 minutes",
      "No hidden fees",
      "Transparent terms"
    ],
    time: "30 minutes"
  },
  {
    id: 3,
    title: "Receive Funds",
    description: "Money deposited directly into your bank account on the same day for approved applications.",
    icon: CurrencyDollarIcon,
    details: [
      "Same-day payout",
      "Direct bank transfer",
      "Secure transactions",
      "SMS confirmation"
    ],
    time: "Same day"
  }
];

const requirements = [
  "South African citizen or permanent resident",
  "18 years or older",
  "Regular monthly income of at least R3,000",
  "Valid South African bank account",
  "Valid ID document",
  "Proof of income (payslip or bank statement)"
];

const benefits = [
  {
    icon: ClockIcon,
    title: "Same-Day Approval",
    description: "Get approved and funded on the same day for applications submitted before 2 PM on weekdays."
  },
  {
    icon: ShieldCheckIcon,
    title: "NCR Registered",
    description: "Fully registered with the National Credit Regulator, ensuring responsible lending practices."
  },
  {
    icon: UserGroupIcon,
    title: "Personal Service",
    description: "Dedicated customer support team available to help you throughout the loan process."
  },
  {
    icon: PhoneIcon,
    title: "24/7 Support",
    description: "Our customer service team is available around the clock to assist with any questions."
  }
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              How Emergency Loans Work
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Get the cash you need in 3 simple steps. Our streamlined process ensures 
              you receive emergency funds quickly and securely.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary">
                <Link href="/calculator">Calculate Your Loan</Link>
              </Button>
              <Button size="xl" variant="primary" className="bg-white text-blue-600 hover:bg-gray-50">
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get Your Loan in 3 Simple Steps
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our streamlined process is designed to get you the emergency funds you need 
              as quickly as possible, with complete transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <Card key={step.id} className="relative overflow-hidden" variant="elevated">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <step.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="absolute top-4 right-4 bg-blue-600 text-white text-sm font-bold rounded-full w-8 h-8 flex items-center justify-center">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    {step.time}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-0.5 bg-blue-300"></div>
                    <div className="w-0 h-0 border-l-4 border-l-blue-300 border-t-2 border-t-transparent border-b-2 border-b-transparent ml-8 -mt-0.5"></div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Loan Requirements
              </h2>
              <p className="text-lg text-gray-600">
                Simple requirements to qualify for emergency loans up to R15,000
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
              
              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start space-x-3">
                  <ExclamationTriangleIcon className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Important Note</h4>
                    <p className="text-blue-800 text-sm">
                      All applications are subject to our responsible lending criteria and affordability assessment. 
                      We are committed to lending responsibly and will only approve loans you can afford to repay.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose BlueTag Loans?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing fast, transparent, and responsible emergency loans
              when you need them most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center p-6" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Apply now and get the emergency funds you need today.
              Our simple process takes just minutes to complete.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary">
                Apply for Loan Now
              </Button>
              <Button size="xl" variant="primary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/calculator">Calculate Loan Amount</Link>
              </Button>
            </div>
            <p className="text-sm text-blue-200 mt-6">
              NCR Registered • Same-day approval • No hidden fees
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How quickly can I get my loan approved?
                </h3>
                <p className="text-gray-600">
                  Most applications receive instant pre-approval, with final approval within 30 minutes
                  during business hours (8 AM - 5 PM, Monday to Friday). Funds are typically transferred
                  the same day for approved applications.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What documents do I need to apply?
                </h3>
                <p className="text-gray-600">
                  You'll need a valid South African ID, proof of income (recent payslip or bank statement),
                  and your banking details. Our online application makes it easy to upload these documents securely.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Are there any hidden fees?
                </h3>
                <p className="text-gray-600">
                  No, we believe in complete transparency. All fees and interest rates are clearly disclosed
                  upfront before you accept the loan. What you see is what you pay - no surprises.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What if I can't repay on time?
                </h3>
                <p className="text-gray-600">
                  We understand that financial situations can change. Contact us immediately if you're
                  experiencing difficulties, and we'll work with you to find a suitable payment arrangement.
                  Early communication helps us help you.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
