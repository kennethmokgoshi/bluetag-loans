'use client';

import type { Metadata } from "next";
import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  QuestionMarkCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const faqCategories = [
  {
    id: 'application',
    title: 'Application Process',
    icon: QuestionMarkCircleIcon,
    color: 'blue'
  },
  {
    id: 'eligibility',
    title: 'Eligibility & Requirements',
    icon: ShieldCheckIcon,
    color: 'green'
  },
  {
    id: 'loans',
    title: 'Loan Terms & Conditions',
    icon: CurrencyDollarIcon,
    color: 'purple'
  },
  {
    id: 'payments',
    title: 'Payments & Repayment',
    icon: ClockIcon,
    color: 'amber'
  },
  {
    id: 'account',
    title: 'Account Management',
    icon: ExclamationCircleIcon,
    color: 'red'
  }
];

const faqs = [
  // Application Process
  {
    category: 'application',
    question: 'How long does the application process take?',
    answer: 'Our online application takes just 3 minutes to complete. You\'ll receive instant pre-approval, and final approval typically takes 30 minutes during business hours (8 AM - 5 PM, Monday to Friday).'
  },
  {
    category: 'application',
    question: 'What documents do I need to apply?',
    answer: 'You\'ll need: (1) Valid South African ID document, (2) Proof of income (recent payslip or 3 months bank statements), (3) Banking details, and (4) Proof of residence. All documents can be uploaded securely through our online platform.'
  },
  {
    category: 'application',
    question: 'Can I apply if I have bad credit?',
    answer: 'We consider each application individually. While we do check credit history, we focus more on your current ability to repay the loan. Having bad credit doesn\'t automatically disqualify you, but it may affect your loan terms.'
  },
  {
    category: 'application',
    question: 'Is my personal information secure?',
    answer: 'Yes, absolutely. We use bank-level encryption to protect your personal and financial information. We are also registered with the National Credit Regulator and comply with all data protection regulations.'
  },

  // Eligibility & Requirements
  {
    category: 'eligibility',
    question: 'What are the basic requirements to qualify?',
    answer: 'You must be: (1) A South African citizen or permanent resident, (2) 18 years or older, (3) Have a regular monthly income of at least R3,000, (4) Have a valid South African bank account, and (5) Provide valid ID and proof of income.'
  },
  {
    category: 'eligibility',
    question: 'Do I need to be employed to qualify?',
    answer: 'You need regular income, but this doesn\'t have to be from employment. We accept salary, pension, business income, and regular contract work. Social grants alone are not accepted as primary income.'
  },
  {
    category: 'eligibility',
    question: 'Can I apply if I\'m under debt review?',
    answer: 'Unfortunately, we cannot approve loans for applicants who are currently under debt review or administration. You would need to be cleared from debt review before applying.'
  },
  {
    category: 'eligibility',
    question: 'What is the minimum and maximum loan amount?',
    answer: 'We offer emergency loans from R1,000 to R15,000. The exact amount you qualify for depends on your income, expenses, and affordability assessment.'
  },

  // Loan Terms & Conditions
  {
    category: 'loans',
    question: 'What is the interest rate on loans?',
    answer: 'Our standard interest rate is 18% per annum. This rate is fixed and transparent - there are no hidden fees or charges. The total cost of your loan is clearly displayed before you accept the offer.'
  },
  {
    category: 'loans',
    question: 'What are the repayment terms?',
    answer: 'We offer flexible repayment terms from 1 to 3 months. You can choose monthly payments that fit your budget. Early repayment is allowed without penalties.'
  },
  {
    category: 'loans',
    question: 'Are there any hidden fees?',
    answer: 'No, we believe in complete transparency. All fees and charges are clearly disclosed upfront. What you see in your loan agreement is exactly what you\'ll pay - no surprises.'
  },
  {
    category: 'loans',
    question: 'Can I pay off my loan early?',
    answer: 'Yes, you can pay off your loan early at any time without penalties. Early repayment can save you money on interest charges.'
  },

  // Payments & Repayment
  {
    category: 'payments',
    question: 'How do I make loan payments?',
    answer: 'Payments are automatically deducted from your bank account on your chosen payment date via debit order. You can also make manual payments through EFT, online banking, or at our office.'
  },
  {
    category: 'payments',
    question: 'What happens if I miss a payment?',
    answer: 'If you miss a payment, we\'ll contact you immediately to understand your situation. We may charge a late payment fee as outlined in your agreement. It\'s important to contact us if you\'re experiencing difficulties.'
  },
  {
    category: 'payments',
    question: 'Can I change my payment date?',
    answer: 'Yes, you can request to change your payment date by contacting our customer service team. We\'ll work with you to find a payment date that aligns better with your income schedule.'
  },
  {
    category: 'payments',
    question: 'What if I can\'t afford my payments?',
    answer: 'Contact us immediately if you\'re experiencing financial difficulties. We offer payment arrangements and can work with you to find a solution. Early communication helps us help you better.'
  },

  // Account Management
  {
    category: 'account',
    question: 'How can I check my loan balance?',
    answer: 'You can check your loan balance by logging into your customer portal on our website, calling our customer service line, or visiting our office. We also send regular SMS updates.'
  },
  {
    category: 'account',
    question: 'Can I apply for another loan while I have an existing one?',
    answer: 'Generally, we prefer customers to complete their current loan before applying for a new one. However, in exceptional circumstances, we may consider a second loan based on your payment history and affordability.'
  },
  {
    category: 'account',
    question: 'How do I update my contact details?',
    answer: 'You can update your contact details by logging into your customer portal, calling our customer service team, or visiting our office. It\'s important to keep your details current for account management.'
  },
  {
    category: 'account',
    question: 'What is your complaints process?',
    answer: 'If you have a complaint, first contact our customer service team. If not resolved, you can escalate to our complaints department. As a last resort, you can contact the National Credit Regulator or the Ombudsman for Banking Services.'
  }
];

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState('application');
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleItem = (index: string) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const filteredFAQs = faqs.filter(faq => 
    (selectedCategory === 'all' || faq.category === selectedCategory) &&
    (faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
     faq.answer.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <QuestionMarkCircleIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Find answers to common questions about our emergency loans, 
              application process, and loan management.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-md leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Questions
            </button>
            {faqCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {filteredFAQs.length === 0 ? (
              <Card className="p-8 text-center">
                <QuestionMarkCircleIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No FAQs Found</h3>
                <p className="text-gray-600">Try adjusting your search or category filter.</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredFAQs.map((faq, index) => {
                  const itemKey = `${faq.category}-${index}`;
                  const isOpen = openItems.includes(itemKey);
                  
                  return (
                    <Card key={itemKey} className="overflow-hidden">
                      <button
                        onClick={() => toggleItem(itemKey)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <h3 className="text-lg font-semibold text-gray-900 pr-4">
                          {faq.question}
                        </h3>
                        {isOpen ? (
                          <ChevronUpIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        ) : (
                          <ChevronDownIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Our friendly customer service team is here to help with any questions not covered in our FAQ.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 text-center">
                <PhoneIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600 text-sm mb-3">065 866 9404</p>
                <p className="text-xs text-gray-500">Mon-Fri: 8AM-5PM</p>
              </Card>
              <Card className="p-6 text-center">
                <ChatBubbleLeftRightIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-gray-600 text-sm mb-3">Instant help online</p>
                <p className="text-xs text-gray-500">Mon-Fri: 8AM-8PM</p>
              </Card>
              <Card className="p-6 text-center">
                <QuestionMarkCircleIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Contact Form</h3>
                <p className="text-gray-600 text-sm mb-3">Send us a message</p>
                <p className="text-xs text-gray-500">Response within 2 hours</p>
              </Card>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/contact">Contact Support</Link>
              </Button>
              <Button size="lg" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                Start Live Chat
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Our friendly customer service team is here to help with any questions not covered in our FAQ.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 text-center">
                <PhoneIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600 text-sm mb-3">065 866 9404</p>
                <p className="text-xs text-gray-500">Mon-Fri: 8AM-5PM</p>
              </Card>
              <Card className="p-6 text-center">
                <ChatBubbleLeftRightIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-gray-600 text-sm mb-3">Instant help online</p>
                <p className="text-xs text-gray-500">Mon-Fri: 8AM-8PM</p>
              </Card>
              <Card className="p-6 text-center">
                <QuestionMarkCircleIcon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Contact Form</h3>
                <p className="text-gray-600 text-sm mb-3">Send us a message</p>
                <p className="text-xs text-gray-500">Response within 2 hours</p>
              </Card>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/contact">Contact Support</Link>
              </Button>
              <Button size="lg" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                Start Live Chat
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
