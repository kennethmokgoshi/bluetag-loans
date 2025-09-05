import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  UserIcon,
  IdentificationIcon,
  CurrencyDollarIcon,
  BanknotesIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Loan Eligibility Requirements - Emergency Loans South Africa | BlueTag Loans",
  description: "Check if you qualify for emergency loans from R1,000 to R15,000. Simple eligibility requirements for South African residents. Apply online today.",
  keywords: "loan eligibility, emergency loan requirements, qualify for loan, South Africa loans, NCR registered, loan criteria, emergency cash eligibility",
  openGraph: {
    title: "Emergency Loan Eligibility - BlueTag Loans Requirements",
    description: "Check if you qualify for emergency loans. Simple requirements for South African residents. Same-day approval available.",
    type: "website",
    url: "https://bluetagloans.co.za/eligibility",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emergency Loan Eligibility - BlueTag Loans",
    description: "Check if you qualify for emergency loans. Simple requirements for South African residents.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/eligibility",
  },
};

const basicRequirements = [
  {
    icon: UserIcon,
    title: "Age Requirement",
    description: "Must be 18 years or older",
    details: "You must be at least 18 years old to apply for a loan with BlueTag Loans."
  },
  {
    icon: IdentificationIcon,
    title: "South African Resident",
    description: "SA citizen or permanent resident",
    details: "Must be a South African citizen or hold permanent residency status."
  },
  {
    icon: CurrencyDollarIcon,
    title: "Regular Income",
    description: "Minimum R3,000 monthly income",
    details: "Must have a regular monthly income of at least R3,000 from employment, pension, or business."
  },
  {
    icon: BanknotesIcon,
    title: "Bank Account",
    description: "Valid SA bank account",
    details: "Must have an active South African bank account in your name for at least 3 months."
  },
  {
    icon: DocumentTextIcon,
    title: "Required Documents",
    description: "Valid ID and proof of income",
    details: "Must provide valid South African ID and recent proof of income (payslip or bank statement)."
  },
  {
    icon: ShieldCheckIcon,
    title: "Credit Assessment",
    description: "Subject to affordability check",
    details: "All applications undergo responsible lending assessment to ensure affordability."
  }
];

const incomeTypes = [
  { type: "Salary", accepted: true, description: "Regular employment income" },
  { type: "Pension", accepted: true, description: "Government or private pension" },
  { type: "Business Income", accepted: true, description: "Proven business income (3+ months)" },
  { type: "Freelance/Contract", accepted: true, description: "Regular contract work" },
  { type: "Social Grants", accepted: false, description: "Not accepted as primary income" },
  { type: "Unemployment Benefits", accepted: false, description: "Not accepted as primary income" }
];

const documents = [
  {
    category: "Identity Documents",
    items: [
      "Valid South African ID document (green book or smart card)",
      "Passport (for non-SA citizens with permanent residency)"
    ]
  },
  {
    category: "Proof of Income",
    items: [
      "Latest payslip (not older than 30 days)",
      "3 months bank statements",
      "Pension certificate (for pensioners)",
      "Business financial statements (for business owners)"
    ]
  },
  {
    category: "Banking Details",
    items: [
      "Bank account details (account number, branch code)",
      "Proof of banking (bank statement or cancelled cheque)",
      "Account must be in applicant's name"
    ]
  }
];

const disqualifyingFactors = [
  "Under debt review or administration",
  "Blacklisted with credit bureaus",
  "Unemployed with no regular income",
  "Recent bankruptcy or insolvency",
  "Fraudulent application information",
  "Multiple outstanding loans with other lenders"
];

export default function EligibilityPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Loan Eligibility Requirements
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Check if you qualify for emergency loans from R1,000 to R15,000. 
              Our simple requirements make it easy to get the help you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary">
                Check Eligibility Now
              </Button>
              <Button size="xl" variant="primary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/calculator">Calculate Your Loan</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Basic Requirements */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Basic Requirements
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet these simple criteria to qualify for an emergency loan with BlueTag Loans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {basicRequirements.map((requirement, index) => (
              <Card key={index} className="text-center p-6" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <requirement.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{requirement.title}</h3>
                <p className="text-blue-600 font-medium mb-3">{requirement.description}</p>
                <p className="text-gray-600 text-sm">{requirement.details}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Income Types */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Accepted Income Types
              </h2>
              <p className="text-lg text-gray-600">
                We accept various types of regular income to help more people qualify for emergency loans.
              </p>
            </div>

            <Card variant="elevated" className="overflow-hidden">
              <div className="divide-y divide-gray-200">
                {incomeTypes.map((income, index) => (
                  <div key={index} className="p-6 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {income.accepted ? (
                        <CheckCircleIcon className="w-6 h-6 text-green-500" />
                      ) : (
                        <XCircleIcon className="w-6 h-6 text-red-500" />
                      )}
                      <div>
                        <h3 className="font-semibold text-gray-900">{income.type}</h3>
                        <p className="text-sm text-gray-600">{income.description}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      income.accepted 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {income.accepted ? 'Accepted' : 'Not Accepted'}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Required Documents
              </h2>
              <p className="text-lg text-gray-600">
                Have these documents ready to speed up your application process.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {documents.map((docCategory, index) => (
                <Card key={index} variant="elevated">
                  <CardHeader title={docCategory.category} />
                  <CardContent>
                    <ul className="space-y-3">
                      {docCategory.items.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Disqualifying Factors */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What May Disqualify You
              </h2>
              <p className="text-lg text-gray-600">
                These factors may prevent approval, but we encourage you to apply as each case is assessed individually.
              </p>
            </div>

            <Card variant="elevated" className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {disqualifyingFactors.map((factor, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <ExclamationTriangleIcon className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{factor}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-start space-x-3">
                  <InformationCircleIcon className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-2">Important Note</h4>
                    <p className="text-amber-800 text-sm">
                      Even if you have some of these factors, we still encourage you to apply.
                      Each application is assessed individually, and we may be able to help
                      depending on your specific circumstances.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Eligibility Checker CTA */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Think You Qualify?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Our quick eligibility check takes just 2 minutes and won't affect your credit score.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary">
                Check Eligibility Now
              </Button>
              <Button size="xl" variant="primary" className="bg-white text-blue-600 hover:bg-gray-50">
                Apply for Loan
              </Button>
            </div>
            <p className="text-sm text-blue-200 mt-6">
              No obligation • Instant results • Secure application
            </p>
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Need Help with Your Application?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Speak to a Loan Specialist
                </h3>
                <p className="text-gray-600 mb-6">
                  Our friendly team can help you understand the requirements and guide you through the application process.
                </p>
                <Button variant="outline" size="lg">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Frequently Asked Questions
                </h3>
                <p className="text-gray-600 mb-6">
                  Find answers to common questions about eligibility, requirements, and the application process.
                </p>
                <Button variant="outline" size="lg">
                  <Link href="/faq">View FAQ</Link>
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible Lending Notice */}
      <section className="py-12 bg-blue-50 border-t border-blue-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Responsible Lending Commitment
            </h3>
            <p className="text-sm text-blue-800 max-w-3xl mx-auto">
              BlueTag Loans is committed to responsible lending practices. We will only approve loans
              that you can afford to repay based on a thorough assessment of your financial situation.
              All lending is subject to the National Credit Act and our internal lending criteria.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
