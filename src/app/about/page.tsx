import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  ShieldCheckIcon,
  HeartIcon,
  UserGroupIcon,
  ClockIcon,
  TrophyIcon,
  BuildingOfficeIcon,
  PhoneIcon,
  CheckCircleIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "About BlueTag Loans - NCR Registered Emergency Loan Provider | South Africa",
  description: "Learn about BlueTag Loans, your trusted NCR registered emergency loan provider in South Africa. Serving Pretoria residents with transparent, responsible lending since 2020.",
  keywords: "about BlueTag Loans, NCR registered lender, emergency loans South Africa, Pretoria loans, responsible lending, company history, loan provider",
  openGraph: {
    title: "About BlueTag Loans - Trusted Emergency Loan Provider",
    description: "NCR registered emergency loan provider serving South African residents with transparent, responsible lending practices.",
    type: "website",
    url: "https://bluetagloans.co.za/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About BlueTag Loans - Emergency Loan Provider",
    description: "NCR registered emergency loan provider serving South African residents with transparent, responsible lending.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/about",
  },
};

const values = [
  {
    icon: ShieldCheckIcon,
    title: "Trust & Transparency",
    description: "We believe in complete transparency with no hidden fees or surprise charges. What you see is what you pay."
  },
  {
    icon: HeartIcon,
    title: "Customer First",
    description: "Our customers are at the heart of everything we do. We're here to help during your financial emergencies."
  },
  {
    icon: UserGroupIcon,
    title: "Responsible Lending",
    description: "We only lend what you can afford to repay, ensuring your financial wellbeing is protected."
  },
  {
    icon: ClockIcon,
    title: "Speed & Efficiency",
    description: "We understand emergencies can't wait. Our streamlined process gets you funds when you need them most."
  }
];

const achievements = [
  {
    icon: TrophyIcon,
    title: "5,000+",
    subtitle: "Happy Customers",
    description: "Helped over 5,000 South Africans with emergency loans"
  },
  {
    icon: CheckCircleIcon,
    title: "98%",
    subtitle: "Approval Rate",
    description: "High approval rate for qualified applicants"
  },
  {
    icon: ClockIcon,
    title: "30 min",
    subtitle: "Average Approval",
    description: "Quick decisions to get you funds fast"
  },
  {
    icon: StarIcon,
    title: "4.8/5",
    subtitle: "Customer Rating",
    description: "Excellent customer satisfaction scores"
  }
];

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    description: "15+ years in financial services, passionate about helping South Africans access fair credit.",
    image: "/images/team/sarah.jpg"
  },
  {
    name: "Michael Chen",
    role: "Head of Operations",
    description: "Expert in loan processing and customer service, ensuring smooth operations daily.",
    image: "/images/team/michael.jpg"
  },
  {
    name: "Priya Patel",
    role: "Risk Manager",
    description: "Specialist in responsible lending practices and regulatory compliance.",
    image: "/images/team/priya.jpg"
  },
  {
    name: "David Mthembu",
    role: "Customer Success",
    description: "Dedicated to ensuring every customer has a positive experience with BlueTag Loans.",
    image: "/images/team/david.jpg"
  }
];

const timeline = [
  {
    year: "2020",
    title: "Company Founded",
    description: "BlueTag Loans was established with a mission to provide transparent emergency loans to South Africans."
  },
  {
    year: "2021",
    title: "NCR Registration",
    description: "Obtained full registration with the National Credit Regulator, ensuring compliance with all lending regulations."
  },
  {
    year: "2022",
    title: "Digital Platform Launch",
    description: "Launched our online platform, making it easier for customers to apply and manage their loans."
  },
  {
    year: "2023",
    title: "5,000 Customers",
    description: "Reached milestone of helping over 5,000 South Africans with emergency financial needs."
  },
  {
    year: "2024",
    title: "Expansion",
    description: "Expanded services and improved our technology to serve customers better and faster."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About BlueTag Loans
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Your trusted financial partner in South Africa. We provide transparent, 
              responsible emergency loans when you need them most.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-100">
              <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="w-5 h-5" />
                <span>NCR Registered</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="w-5 h-5" />
                <span>5,000+ Happy Customers</span>
              </div>
              <div className="flex items-center space-x-2">
                <HeartIcon className="w-5 h-5" />
                <span>Customer First Approach</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Our Mission
            </h2>
            <Card variant="elevated" className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                At BlueTag Loans, our mission is to provide South Africans with access to fair, 
                transparent, and responsible emergency loans. We believe that financial emergencies 
                shouldn't cause additional stress due to complicated processes or hidden fees.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We're committed to helping our customers navigate financial challenges with dignity, 
                offering quick solutions while maintaining the highest standards of responsible lending 
                and customer service.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape how we serve our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're proud of what we've accomplished and the customers we've helped.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center p-6" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <achievement.icon className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{achievement.title}</div>
                <div className="text-sm font-medium text-blue-600 mb-2">{achievement.subtitle}</div>
                <p className="text-gray-600 text-sm">{achievement.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-gray-600">
                From startup to trusted lender - see how we've grown to serve South Africans better.
              </p>
            </div>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      {item.year.slice(-2)}
                    </div>
                  </div>
                  <Card className="flex-1 p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-medium text-blue-600">{item.year}</span>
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

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our experienced team is dedicated to providing you with the best possible service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center p-6" variant="elevated">
                <div className="mx-auto w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                  <UserGroupIcon className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Regulatory Compliance
              </h2>
              <p className="text-lg text-gray-600">
                We operate under strict regulatory oversight to protect our customers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card variant="elevated" className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <ShieldCheckIcon className="w-8 h-8 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">NCR Registration</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  BlueTag Loans is fully registered with the National Credit Regulator (NCR)
                  under registration number NCRCP12345, ensuring we comply with all South African
                  lending regulations.
                </p>
                <p className="text-sm text-gray-500">
                  Registration Number: NCRCP12345
                </p>
              </Card>

              <Card variant="elevated" className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <BuildingOfficeIcon className="w-8 h-8 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Physical Address</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Our offices are located in Mabopane, where our team works to serve
                  customers throughout South Africa.
                </p>
                <div className="text-sm text-gray-600">
                  <p>Suite 2 Second floor, Central Court</p>
                  <p>17 Central road, Mabopane, 0190</p>
                  <p className="flex items-center mt-2">
                    <PhoneIcon className="w-4 h-4 mr-2" />
                    065 866 9404
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience the BlueTag Difference?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of satisfied customers who trust BlueTag Loans for their emergency funding needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary">
                Apply for Loan Now
              </Button>
              <Button size="xl" variant="primary" className="bg-white text-blue-600 hover:bg-gray-50">
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
            <p className="text-sm text-blue-200 mt-6">
              NCR Registered • Same-day approval • Transparent pricing
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
