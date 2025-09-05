'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { LoanCalculator } from '@/components/features/LoanCalculator';
import {
  CheckCircleIcon,
  ClockIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  MapPinIcon,
  StarIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

const valuePropositions = [
  {
    icon: ClockIcon,
    title: 'Same-Day Approval',
    description: 'Get an answer within hours, not days',
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Transparent Pricing',
    description: 'No hidden fees, ever',
  },
  {
    icon: CheckCircleIcon,
    title: 'Flexible Terms',
    description: '1 to 3 month repayment options',
  },
  {
    icon: UserGroupIcon,
    title: 'Local Support',
    description: 'Pretoria-based team that understands your needs',
  },
  {
    icon: ShieldCheckIcon,
    title: 'NCR Registered',
    description: 'Fully compliant and regulated for your protection',
  },
  {
    icon: MapPinIcon,
    title: 'Gauteng Focused',
    description: 'Serving our local community with pride',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Pretoria',
    rating: 5,
    text: 'When my car broke down on the way to work, BlueTag Loans helped me get it fixed the same day. The process was so simple and the team was incredibly helpful.',
  },
  {
    name: 'Thabo K.',
    location: 'Centurion',
    rating: 5,
    text: 'No hidden fees, no surprises. They told me exactly what I\'d pay back and stuck to it. Highly recommend!',
  },
  {
    name: 'Maria L.',
    location: 'Midrand',
    rating: 5,
    text: 'Fast, friendly, and professional. Got approved in 2 hours and had the money the next day. Exactly what I needed for my medical emergency.',
  },
];

export default function Home() {
  const handleApplyClick = () => {
    // TODO: Navigate to application form
    console.log('Apply clicked');
  };

  const handleChatClick = () => {
    // TODO: Open chat widget
    console.log('Chat clicked');
  };

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container-custom py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-balance">
                  Quick Cash When
                  <span className="text-yellow-300"> Life Happens</span>
                </h1>
                <p className="text-xl lg:text-2xl text-blue-100 text-balance">
                  NCR-registered emergency loans for Pretoria residents. Same-day approval,
                  transparent terms, flexible repayment.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="xl"
                  variant="secondary"
                  onClick={() => handleApplyClick()}
                >
                  Get Your Loan in 3 Simple Steps
                </Button>
                <Button
                  size="xl"
                  variant="primary"
                  onClick={handleChatClick}
                  leftIcon={<ChatBubbleLeftRightIcon className="h-5 w-5" />}
                  className="bg-white text-blue-600 hover:bg-gray-50 border-2 border-white"
                >
                  Chat With Us Now
                </Button>
              </div>

              <div className="flex flex-wrap gap-6 text-sm text-blue-100">
                <div className="flex items-center space-x-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-300" />
                  <span>Same-day approval</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-300" />
                  <span>R1,000 - R15,000</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-300" />
                  <span>1-3 month terms</span>
                </div>
              </div>
            </div>

            <div className="lg:pl-8">
              <LoanCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose BlueTag Loans?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're not just another lender. We're your neighbors in Pretoria,
              committed to helping our community with transparent, responsible financial solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valuePropositions.map((prop, index) => (
              <Card key={index} className="text-center" hover>
                <CardContent className="pt-8">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <prop.icon className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-gray-600">
                    {prop.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
