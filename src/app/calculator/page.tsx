'use client';

import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { LoanCalculator } from '@/components/features/LoanCalculator';
import {
  CalculatorIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const loanFeatures = [
  {
    icon: CurrencyDollarIcon,
    title: "R1,000 - R15,000",
    description: "Flexible loan amounts to meet your emergency needs"
  },
  {
    icon: ClockIcon,
    title: "1-3 Month Terms",
    description: "Short-term repayment options that fit your budget"
  },
  {
    icon: ShieldCheckIcon,
    title: "18% Interest Rate",
    description: "Competitive and transparent pricing with no hidden fees"
  },
  {
    icon: CheckCircleIcon,
    title: "Same-Day Approval",
    description: "Quick decisions and fast funding when you need it most"
  }
];

const calculatorBenefits = [
  "See exact monthly payments before applying",
  "Compare different loan amounts and terms",
  "No obligation to apply after calculating",
  "Transparent breakdown of all costs",
  "Instant results with detailed payment schedule"
];

const loanPurposes = [
  "Medical emergencies",
  "Car repairs",
  "Home maintenance",
  "Unexpected bills",
  "School fees",
  "Debt consolidation",
  "Family emergencies",
  "Business expenses"
];

export default function CalculatorPage() {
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
              Emergency Loan Calculator
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Calculate your loan payments instantly. See exactly what you'll pay 
              with our transparent pricing and flexible terms.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-100">
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="w-5 h-5" />
                <span>NCR Registered</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="w-5 h-5" />
                <span>Same-day approval</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="w-5 h-5" />
                <span>No hidden fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Calculator */}
              <div className="lg:col-span-2">
                <LoanCalculator />
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                <Card variant="elevated">
                  <CardHeader title="Loan Features" />
                  <CardContent>
                    <div className="space-y-4">
                      {loanFeatures.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            <feature.icon className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                            <p className="text-sm text-gray-600">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card variant="elevated">
                  <CardHeader title="Calculator Benefits" />
                  <CardContent>
                    <ul className="space-y-2">
                      {calculatorBenefits.map((benefit, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card variant="elevated" className="bg-blue-50 border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <InformationCircleIcon className="w-6 h-6 text-blue-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-2">Need Help?</h4>
                        <p className="text-sm text-blue-800 mb-3">
                          Our loan specialists are available to help you choose the right loan amount and term.
                        </p>
                        <Button size="sm" variant="primary" className="bg-blue-600 hover:bg-blue-700">
                          <Link href="/contact">Contact Us</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Purposes Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Can You Use Your Loan For?
            </h2>
            <p className="text-lg text-gray-600 mb-12">
              Our emergency loans can help with various unexpected expenses and financial needs.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {loanPurposes.map((purpose, index) => (
                <Card key={index} className="p-4 text-center hover:shadow-md transition-shadow">
                  <p className="text-sm font-medium text-gray-700">{purpose}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Apply?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Once you've calculated your loan, learn about our simple 3-step application process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary">
                Apply for Loan Now
              </Button>
              <Button size="xl" variant="outline">
                <Link href="/how-it-works">How It Works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Important Information */}
      <section className="py-12 bg-blue-50 border-t border-blue-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-semibold text-blue-900 mb-4 text-center">
              Important Loan Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-blue-800">
              <div>
                <h4 className="font-semibold mb-2">Responsible Lending</h4>
                <p>
                  We are committed to responsible lending practices. All loans are subject to 
                  affordability assessments and our lending criteria.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">NCR Registration</h4>
                <p>
                  BlueTag Loans is registered with the National Credit Regulator (NCR) and 
                  complies with all South African lending regulations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
