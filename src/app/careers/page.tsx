import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  BriefcaseIcon,
  UserGroupIcon,
  HeartIcon,
  TrophyIcon,
  AcademicCapIcon,
  ClockIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  CalendarIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Careers at BlueTag Loans - Join Our Team | South Africa Jobs",
  description: "Join BlueTag Loans and help us provide fair, transparent emergency loans to South Africans. Explore career opportunities in fintech, customer service, and more.",
  keywords: "BlueTag Loans careers, fintech jobs South Africa, customer service jobs, loan specialist careers, financial services jobs",
  openGraph: {
    title: "Careers at BlueTag Loans - Join Our Mission",
    description: "Join our team and help provide fair, transparent emergency loans to South Africans. Explore exciting career opportunities.",
    type: "website",
    url: "https://bluetagloans.co.za/careers",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at BlueTag Loans",
    description: "Join our team and help provide fair, transparent emergency loans to South Africans.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/careers",
  },
};

const benefits = [
  {
    icon: CurrencyDollarIcon,
    title: "Competitive Salary",
    description: "Market-competitive salaries with annual reviews and performance bonuses"
  },
  {
    icon: ShieldCheckIcon,
    title: "Medical Aid",
    description: "Comprehensive medical aid coverage for you and your family"
  },
  {
    icon: AcademicCapIcon,
    title: "Learning & Development",
    description: "Continuous learning opportunities, training programs, and conference attendance"
  },
  {
    icon: ClockIcon,
    title: "Flexible Hours",
    description: "Flexible working hours and remote work options to support work-life balance"
  },
  {
    icon: CalendarIcon,
    title: "Generous Leave",
    description: "25 days annual leave plus public holidays and family responsibility leave"
  },
  {
    icon: TrophyIcon,
    title: "Performance Rewards",
    description: "Recognition programs and performance-based bonuses for exceptional work"
  }
];

const values = [
  {
    icon: HeartIcon,
    title: "Customer First",
    description: "We put our customers at the center of everything we do. Every decision starts with asking how it helps our customers.",
    color: "red"
  },
  {
    icon: ShieldCheckIcon,
    title: "Transparency",
    description: "We believe in honest, open communication with customers and colleagues. No hidden agendas or surprise fees.",
    color: "blue"
  },
  {
    icon: UserGroupIcon,
    title: "Team Collaboration",
    description: "We work together to achieve common goals. Everyone's contribution is valued and respected.",
    color: "green"
  },
  {
    icon: TrophyIcon,
    title: "Excellence",
    description: "We strive for excellence in everything we do, continuously improving our services and processes.",
    color: "purple"
  }
];

const openPositions = [
  {
    title: "Customer Service Representative",
    department: "Customer Support",
    location: "Mabopane, Pretoria",
    type: "Full-time",
    description: "Help customers with loan applications, payments, and account management. Provide exceptional service and support during financial emergencies.",
    requirements: [
      "Matric certificate or equivalent",
      "2+ years customer service experience",
      "Excellent communication skills in English and local languages",
      "Empathy and patience when dealing with customers",
      "Basic computer literacy"
    ],
    responsibilities: [
      "Handle customer inquiries via phone, email, and chat",
      "Assist with loan applications and documentation",
      "Resolve payment and account issues",
      "Maintain accurate customer records",
      "Provide product information and guidance"
    ]
  },
  {
    title: "Loan Specialist",
    department: "Operations",
    location: "Mabopane, Pretoria",
    type: "Full-time",
    description: "Assess loan applications, conduct affordability checks, and ensure responsible lending practices while helping customers access emergency funds.",
    requirements: [
      "Degree in Finance, Economics, or related field",
      "3+ years experience in lending or credit assessment",
      "Knowledge of National Credit Act and regulations",
      "Strong analytical and decision-making skills",
      "Attention to detail and accuracy"
    ],
    responsibilities: [
      "Review and assess loan applications",
      "Conduct affordability and credit assessments",
      "Ensure compliance with lending regulations",
      "Make loan approval decisions",
      "Maintain loan documentation and records"
    ]
  },
  {
    title: "Digital Marketing Specialist",
    department: "Marketing",
    location: "Remote/Hybrid",
    type: "Full-time",
    description: "Drive our digital marketing efforts to reach South Africans who need emergency loans, focusing on ethical marketing and customer education.",
    requirements: [
      "Degree in Marketing, Communications, or related field",
      "3+ years digital marketing experience",
      "Experience with Google Ads, Facebook Ads, and SEO",
      "Knowledge of financial services marketing regulations",
      "Creative thinking and analytical skills"
    ],
    responsibilities: [
      "Develop and execute digital marketing campaigns",
      "Manage social media presence and content",
      "Optimize website for search engines",
      "Create educational content about financial literacy",
      "Analyze campaign performance and ROI"
    ]
  }
];

const workCulture = [
  {
    title: "Meaningful Work",
    description: "Every day, you'll help South Africans during their financial emergencies, making a real difference in people's lives."
  },
  {
    title: "Growth Opportunities",
    description: "As a growing company, we offer plenty of opportunities for career advancement and skill development."
  },
  {
    title: "Inclusive Environment",
    description: "We celebrate diversity and create an inclusive workplace where everyone can thrive and contribute."
  },
  {
    title: "Innovation Focus",
    description: "We encourage new ideas and innovative solutions to improve our services and customer experience."
  }
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <BriefcaseIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Join Our Mission
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">
              Help us provide fair, transparent emergency loans to South Africans. 
              Build a meaningful career while making a real difference in people's lives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-50">
                View Open Positions
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-purple-600">
                Learn About Our Culture
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Work at BlueTag Loans?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join a company that's making a positive impact in South African financial services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {workCulture.map((item, index) => (
              <Card key={index} className="p-6 text-center" variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These values guide how we work together and serve our customers every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center" variant="elevated">
                <div className={`mx-auto w-12 h-12 bg-${value.color}-100 rounded-full flex items-center justify-center mb-4`}>
                  <value.icon className={`w-6 h-6 text-${value.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Employee Benefits
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We believe in taking care of our team with comprehensive benefits and support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <benefit.icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{benefit.title}</h3>
                </div>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Open Positions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join our growing team and help us serve more South Africans with fair emergency loans.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {openPositions.map((position, index) => (
              <Card key={index} variant="elevated">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{position.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <BuildingOfficeIcon className="w-4 h-4" />
                          <span>{position.department}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPinIcon className="w-4 h-4" />
                          <span>{position.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <ClockIcon className="w-4 h-4" />
                          <span>{position.type}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="primary" className="mt-4 md:mt-0">
                      Apply Now
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">{position.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Requirements:</h4>
                      <ul className="space-y-2">
                        {position.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-600">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Responsibilities:</h4>
                      <ul className="space-y-2">
                        {position.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircleIcon className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-600">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              How to Apply
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <Card className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                  1
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Submit Application</h3>
                <p className="text-sm text-gray-600">Send your CV and cover letter to careers@bluetagloans.co.za</p>
              </Card>

              <Card className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                  2
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Initial Review</h3>
                <p className="text-sm text-gray-600">We'll review your application and contact you within 5 business days</p>
              </Card>

              <Card className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                  3
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Interview Process</h3>
                <p className="text-sm text-gray-600">Phone screening followed by in-person or video interview</p>
              </Card>

              <Card className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                  4
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Welcome Aboard</h3>
                <p className="text-sm text-gray-600">Reference checks, offer letter, and onboarding process</p>
              </Card>
            </div>

            <Card className="p-8" variant="elevated">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Don't See the Right Position?
              </h3>
              <p className="text-gray-600 mb-6">
                We're always looking for talented individuals who share our values.
                Send us your CV and tell us how you'd like to contribute to our mission.
              </p>
              <Button size="lg" variant="outline">
                Send Speculative Application
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact HR */}
      <section className="py-16 bg-purple-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Join Our Team?
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Take the next step in your career and help us make a difference in South African financial services.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 text-center">
                <h3 className="font-semibold text-gray-900 mb-2">Email Applications</h3>
                <p className="text-gray-600 text-sm mb-3">careers@bluetagloans.co.za</p>
                <p className="text-xs text-gray-500">Include position title in subject line</p>
              </Card>

              <Card className="p-6 text-center">
                <h3 className="font-semibold text-gray-900 mb-2">HR Inquiries</h3>
                <p className="text-gray-600 text-sm mb-3">065 866 9404</p>
                <p className="text-xs text-gray-500">Mon-Fri: 9AM-4PM</p>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-50">
                View All Positions
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-purple-600">
                <Link href="/contact">Contact HR Team</Link>
              </Button>
            </div>

            <p className="text-sm text-purple-200 mt-6">
              Equal opportunity employer • Diverse and inclusive workplace • Growth opportunities
            </p>
          </div>
        </div>
      </section>

      {/* Contact HR */}
      <section className="py-16 bg-purple-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Join Our Team?
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Take the next step in your career and help us make a difference in South African financial services.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-50">
                Apply Now
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-purple-600">
                <Link href="/contact">Contact HR Team</Link>
              </Button>
            </div>

            <p className="text-sm text-purple-200 mt-6">
              Equal opportunity employer • Diverse and inclusive workplace • Growth opportunities
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
