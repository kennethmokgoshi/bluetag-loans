import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  HeartIcon,
  LightBulbIcon,
  UserGroupIcon,
  TrophyIcon,
  ShieldCheckIcon,
  BuildingOfficeIcon,
  ClockIcon,
  StarIcon,
  CheckCircleIcon,
  HandRaisedIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Our Story - How BlueTag Loans Started | South African Loan Provider",
  description: "Learn the story behind BlueTag Loans, from startup to trusted NCR registered lender. Our mission to provide fair, transparent emergency loans to South Africans.",
  keywords: "BlueTag Loans story, company history, South African lender, NCR registered, emergency loans, financial services history",
  openGraph: {
    title: "Our Story - BlueTag Loans Journey",
    description: "From startup to trusted lender - learn how BlueTag Loans became South Africa's preferred emergency loan provider.",
    type: "website",
    url: "https://bluetagloans.co.za/story",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story - BlueTag Loans",
    description: "From startup to trusted lender - learn our journey to becoming South Africa's preferred emergency loan provider.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/story",
  },
};

const timeline = [
  {
    year: "2019",
    title: "The Idea",
    description: "Founded by Sarah Johnson after experiencing firsthand the challenges of accessing fair emergency loans in South Africa. The vision was simple: create a transparent, customer-first lending service.",
    icon: LightBulbIcon,
    color: "yellow"
  },
  {
    year: "2020",
    title: "Company Launch",
    description: "BlueTag Loans officially launched with a small team of 3 people, focusing on providing emergency loans with complete transparency and no hidden fees.",
    icon: BuildingOfficeIcon,
    color: "blue"
  },
  {
    year: "2021",
    title: "NCR Registration",
    description: "Achieved full registration with the National Credit Regulator, demonstrating our commitment to responsible lending and regulatory compliance.",
    icon: ShieldCheckIcon,
    color: "green"
  },
  {
    year: "2022",
    title: "Digital Transformation",
    description: "Launched our online platform, making it possible for customers to apply and manage loans entirely online, reducing approval times to 30 minutes.",
    icon: ClockIcon,
    color: "purple"
  },
  {
    year: "2023",
    title: "5,000 Customers",
    description: "Reached the milestone of helping over 5,000 South Africans with emergency loans, maintaining a 98% customer satisfaction rate.",
    icon: UserGroupIcon,
    color: "red"
  },
  {
    year: "2024",
    title: "Continued Growth",
    description: "Expanded our team and services, introducing new features like payment flexibility and enhanced customer support, while maintaining our core values.",
    icon: TrophyIcon,
    color: "amber"
  }
];

const founders = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    story: "After struggling to find fair emergency loans during a personal crisis, Sarah founded BlueTag Loans with a mission to provide transparent, accessible financial services to all South Africans.",
    background: "15+ years in financial services",
    vision: "Making emergency loans accessible and fair for everyone"
  },
  {
    name: "Michael Chen",
    role: "Co-Founder & CTO",
    story: "Michael joined Sarah's vision early on, bringing his technology expertise to create a seamless digital lending platform that puts customers first.",
    background: "Technology and fintech specialist",
    vision: "Using technology to simplify financial services"
  }
];

const values = [
  {
    icon: HeartIcon,
    title: "Customer First",
    description: "Every decision we make starts with asking: 'How does this help our customers?' We exist to serve, not to profit at your expense.",
    story: "When we started, we promised to always put customers first. This means transparent pricing, fair terms, and genuine support when you need it most."
  },
  {
    icon: ShieldCheckIcon,
    title: "Transparency",
    description: "No hidden fees, no surprise charges, no fine print tricks. What you see is what you pay, guaranteed.",
    story: "Too many lenders hide costs in complex terms. We believe you deserve to know exactly what you're paying from the start."
  },
  {
    icon: HandRaisedIcon,
    title: "Responsible Lending",
    description: "We only lend what you can afford to repay. Your financial wellbeing is more important than our profits.",
    story: "We've turned down profitable loans because they weren't in the customer's best interest. That's the BlueTag difference."
  },
  {
    icon: UserGroupIcon,
    title: "Community Focus",
    description: "We're not just a lender - we're part of the South African community, committed to helping our neighbors succeed.",
    story: "Every loan we make is to a real person with real needs. We take that responsibility seriously and treat every customer like family."
  }
];

const milestones = [
  {
    number: "5,000+",
    label: "Customers Helped",
    description: "South Africans who've received emergency loans"
  },
  {
    number: "R50M+",
    label: "Loans Provided",
    description: "Total emergency funding provided to customers"
  },
  {
    number: "98%",
    label: "Satisfaction Rate",
    description: "Customers who would recommend us to friends"
  },
  {
    number: "30min",
    label: "Average Approval",
    description: "From application to approval decision"
  }
];

const impact = [
  {
    title: "Medical Emergencies",
    description: "Helped families cover unexpected medical expenses",
    count: "1,200+ families"
  },
  {
    title: "Vehicle Repairs",
    description: "Got people back on the road and to work",
    count: "800+ repairs funded"
  },
  {
    title: "Education Support",
    description: "Ensured children could continue their education",
    count: "600+ school fees paid"
  },
  {
    title: "Home Repairs",
    description: "Helped families maintain safe living conditions",
    count: "400+ homes repaired"
  }
];

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <HeartIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              From a simple idea to help South Africans access fair emergency loans, 
              to becoming a trusted NCR registered lender serving thousands of customers.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-100">
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="w-5 h-5" />
                <span>Founded in 2020</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="w-5 h-5" />
                <span>NCR Registered</span>
              </div>
              <div className="flex items-center space-x-2">
                <UserGroupIcon className="w-5 h-5" />
                <span>5,000+ Customers Served</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              It Started with a Personal Experience
            </h2>
            <Card variant="elevated" className="p-8 text-left">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                "In 2019, I found myself in a financial emergency when my car broke down and I needed R5,000 for repairs. 
                As a working professional with good credit, I thought getting a small loan would be straightforward. 
                I was wrong."
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                "Every lender I approached had hidden fees, complex terms, or interest rates that seemed designed to trap 
                customers in debt. The process was slow, stressful, and felt predatory. I knew there had to be a better way."
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                "That's when I decided to create BlueTag Loans - a lending service that treats customers with respect, 
                offers transparent pricing, and actually helps people during their emergencies instead of making them worse."
              </p>
              <div className="mt-6 flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserGroupIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Sarah Johnson</p>
                  <p className="text-gray-600">CEO & Founder, BlueTag Loans</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From startup to trusted lender - here's how we've grown while staying true to our values.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 bg-${item.color}-100 rounded-full flex items-center justify-center`}>
                      <item.icon className={`w-6 h-6 text-${item.color}-600`} />
                    </div>
                  </div>
                  <Card className="flex-1 p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                        {item.year}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These values guide every decision we make and every interaction we have with customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <value.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{value.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{value.description}</p>
                <p className="text-sm text-gray-500 italic">"{value.story}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These numbers represent real people we've helped during their financial emergencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {milestones.map((milestone, index) => (
              <Card key={index} className="text-center p-6" variant="elevated">
                <div className="text-4xl font-bold text-blue-600 mb-2">{milestone.number}</div>
                <div className="text-lg font-semibold text-gray-900 mb-2">{milestone.label}</div>
                <p className="text-gray-600 text-sm">{milestone.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Real Impact */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real Stories, Real Impact
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Behind every number is a real person whose life we've helped improve during a difficult time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {impact.map((item, index) => (
              <Card key={index} className="p-6 text-center" variant="elevated">
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                <div className="text-blue-600 font-medium text-sm">{item.count}</div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="p-8 max-w-2xl mx-auto" variant="elevated">
              <StarIcon className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Customer Testimonial
              </h3>
              <p className="text-gray-600 italic mb-4">
                "BlueTag Loans helped me when my daughter needed emergency surgery. The process was quick,
                transparent, and stress-free during an already difficult time. I'm grateful for their
                genuine care and support."
              </p>
              <p className="text-sm text-gray-500">- Maria S., Pretoria</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Looking Forward
            </h2>
            <Card variant="elevated" className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Our story is far from over. As we continue to grow, we remain committed to our founding principles:
                transparency, fairness, and putting customers first. We're constantly innovating to make emergency
                loans more accessible and affordable for all South Africans.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We're working on new features like financial education resources, budgeting tools, and even more
                flexible payment options. Our goal is to not just provide loans, but to help our customers build
                better financial futures.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Thank you for being part of our story. Whether you're a current customer, a future customer,
                or just someone who believes in fair financial services - you're helping us create a better
                lending industry for everyone.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Be Part of Our Story
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of South Africans who trust BlueTag Loans for their emergency funding needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
                Apply for Emergency Loan
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
            <p className="text-sm text-blue-200 mt-6">
              NCR Registered • Transparent Pricing • Customer First Approach
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
