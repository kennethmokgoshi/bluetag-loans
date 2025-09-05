import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  CreditCardIcon,
  BanknotesIcon,
  CalendarIcon,
  PhoneIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  HandRaisedIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Payment Help & Support - Loan Payment Assistance | BlueTag Loans",
  description: "Get help with loan payments, payment methods, missed payments, and financial difficulties. Multiple payment options and support available.",
  keywords: "loan payment help, payment methods, missed payment, financial difficulty, payment arrangement, loan support",
  openGraph: {
    title: "Payment Help & Support - BlueTag Loans",
    description: "Get help with loan payments, payment methods, and financial difficulties. Support available 24/7.",
    type: "website",
    url: "https://bluetagloans.co.za/payment-help",
  },
  twitter: {
    card: "summary_large_image",
    title: "Payment Help & Support - BlueTag Loans",
    description: "Get help with loan payments and financial difficulties. Support available 24/7.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/payment-help",
  },
};

const paymentMethods = [
  {
    icon: BanknotesIcon,
    title: "Debit Order",
    description: "Automatic monthly deductions from your bank account",
    features: ["Set and forget", "Never miss a payment", "Most convenient option"],
    recommended: true
  },
  {
    icon: CreditCardIcon,
    title: "Online Banking",
    description: "Pay directly through your bank's online platform",
    features: ["Instant payment", "Available 24/7", "Secure and convenient"],
    recommended: false
  },
  {
    icon: DocumentTextIcon,
    title: "EFT Transfer",
    description: "Electronic funds transfer to our bank account",
    features: ["Same-day processing", "Use reference number", "Bank confirmation"],
    recommended: false
  },
  {
    icon: PhoneIcon,
    title: "Phone Payment",
    description: "Pay over the phone with our customer service team",
    features: ["Personal assistance", "Immediate confirmation", "Available during business hours"],
    recommended: false
  }
];

const paymentSteps = [
  {
    step: 1,
    title: "Choose Payment Method",
    description: "Select your preferred payment option from the available methods"
  },
  {
    step: 2,
    title: "Enter Payment Details",
    description: "Provide your loan reference number and payment amount"
  },
  {
    step: 3,
    title: "Confirm Payment",
    description: "Review details and confirm your payment"
  },
  {
    step: 4,
    title: "Receive Confirmation",
    description: "Get instant confirmation via SMS and email"
  }
];

const troubleshooting = [
  {
    icon: ExclamationTriangleIcon,
    title: "Missed Payment",
    description: "What to do if you've missed a payment",
    solutions: [
      "Contact us immediately to discuss options",
      "Make payment as soon as possible to avoid additional fees",
      "Set up payment reminders to prevent future missed payments",
      "Consider switching to debit order for automatic payments"
    ]
  },
  {
    icon: ClockIcon,
    title: "Payment Difficulties",
    description: "If you're struggling to make payments",
    solutions: [
      "Call our customer service team to discuss payment arrangements",
      "Provide details of your current financial situation",
      "We may be able to adjust your payment schedule",
      "Early communication helps us help you better"
    ]
  },
  {
    icon: CurrencyDollarIcon,
    title: "Payment Not Reflecting",
    description: "If your payment hasn't been processed",
    solutions: [
      "Check your bank statement for the transaction",
      "Allow 24-48 hours for processing",
      "Contact us with your payment reference number",
      "Keep proof of payment for your records"
    ]
  },
  {
    icon: CalendarIcon,
    title: "Change Payment Date",
    description: "If you need to change your payment date",
    solutions: [
      "Contact customer service at least 5 days before your next payment",
      "Provide your preferred payment date",
      "We'll confirm the change in writing",
      "New date must align with your income schedule"
    ]
  }
];

const emergencyOptions = [
  {
    title: "Payment Arrangement",
    description: "Temporary adjustment to your payment schedule",
    icon: HandRaisedIcon,
    when: "Short-term financial difficulty"
  },
  {
    title: "Payment Holiday",
    description: "Skip one payment with agreement to catch up later",
    icon: CalendarIcon,
    when: "Unexpected emergency expense"
  },
  {
    title: "Loan Restructure",
    description: "Modify loan terms to reduce monthly payments",
    icon: DocumentTextIcon,
    when: "Long-term financial hardship"
  }
];

export default function PaymentHelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <CreditCardIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Payment Help & Support
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
              Get help with loan payments, explore payment options, and find solutions 
              for payment difficulties. We're here to support you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-green-600 hover:bg-gray-50">
                Make a Payment Now
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-green-600">
                Contact Payment Support
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Payment Methods
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from multiple convenient payment options to manage your loan payments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {paymentMethods.map((method, index) => (
              <Card key={index} className={`p-6 relative ${method.recommended ? 'ring-2 ring-green-500' : ''}`} variant="elevated">
                {method.recommended && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                      Recommended
                    </span>
                  </div>
                )}
                <div className="text-center mb-4">
                  <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <method.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.title}</h3>
                  <p className="text-gray-600 text-sm">{method.description}</p>
                </div>
                <ul className="space-y-2">
                  {method.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Make a Payment */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How to Make a Payment
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to make your loan payment quickly and securely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {paymentSteps.map((step, index) => (
              <Card key={index} className="text-center p-6" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mb-4 font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Start Payment Process
            </Button>
          </div>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Payment Troubleshooting
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Common payment issues and how to resolve them quickly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {troubleshooting.map((issue, index) => (
              <Card key={index} variant="elevated">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <issue.icon className="w-6 h-6 text-amber-600" />
                    <h3 className="text-lg font-semibold text-gray-900">{issue.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mt-2">{issue.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {issue.solutions.map((solution, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Payment Options */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Financial Difficulty Options
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              If you're experiencing financial hardship, we have options to help you manage your payments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {emergencyOptions.map((option, index) => (
              <Card key={index} className="p-6 text-center" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <option.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{option.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{option.description}</p>
                <div className="text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {option.when}
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="p-8 max-w-2xl mx-auto" variant="elevated">
              <ExclamationTriangleIcon className="w-12 h-12 text-amber-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Important: Contact Us Early
              </h3>
              <p className="text-gray-600 mb-6">
                The sooner you contact us about payment difficulties, the more options we have to help you.
                Don't wait until you've missed multiple payments - reach out as soon as you anticipate problems.
              </p>
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
                Contact Payment Support Now
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 bg-green-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Payment Support?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Our payment support team is here to help with any payment questions or difficulties.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 text-center">
                <PhoneIcon className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Call Payment Support</h3>
                <p className="text-gray-600 text-sm mb-3">065 866 9404</p>
                <p className="text-xs text-gray-500">Mon-Fri: 8AM-5PM</p>
              </Card>

              <Card className="p-6 text-center">
                <QuestionMarkCircleIcon className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Payment FAQ</h3>
                <p className="text-gray-600 text-sm mb-3">Common payment questions</p>
                <Button size="sm" variant="outline">
                  <Link href="/faq">View FAQ</Link>
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <ShieldCheckIcon className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Customer Portal</h3>
                <p className="text-gray-600 text-sm mb-3">Manage payments online</p>
                <Button size="sm" variant="outline">
                  <Link href="/portal">Access Portal</Link>
                </Button>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-green-600 hover:bg-gray-50">
                Make Payment Now
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-green-600">
                <Link href="/contact">Contact Support Team</Link>
              </Button>
            </div>

            <p className="text-sm text-green-200 mt-6">
              Available 24/7 for payment emergencies • Secure payment processing • Multiple payment options
            </p>
          </div>
        </div>
      </section>

      {/* Payment Security */}
      <section className="py-12 bg-blue-50 border-t border-blue-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Secure Payment Processing
            </h3>
            <p className="text-sm text-blue-800">
              All payments are processed using bank-level security encryption. Your financial information
              is protected and never stored on our servers. We comply with all South African banking
              regulations and data protection laws.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
