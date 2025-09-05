import type { Metadata } from "next";
import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import {
  NewspaperIcon,
  MicrophoneIcon,
  DocumentTextIcon,
  PhotoIcon,
  CalendarIcon,
  ArrowDownTrayIcon,
  EnvelopeIcon,
  PhoneIcon,
  TrophyIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Press & Media - BlueTag Loans News & Resources | South Africa",
  description: "Latest news, press releases, and media resources about BlueTag Loans. Download logos, photos, and company information for media coverage.",
  keywords: "BlueTag Loans press, media resources, press releases, company news, fintech news South Africa, emergency loans news",
  openGraph: {
    title: "Press & Media - BlueTag Loans",
    description: "Latest news, press releases, and media resources about BlueTag Loans emergency lending services.",
    type: "website",
    url: "https://bluetagloans.co.za/press",
  },
  twitter: {
    card: "summary_large_image",
    title: "Press & Media - BlueTag Loans",
    description: "Latest news and media resources about BlueTag Loans emergency lending services.",
  },
  alternates: {
    canonical: "https://bluetagloans.co.za/press",
  },
};

const pressReleases = [
  {
    date: "2024-01-15",
    title: "BlueTag Loans Reaches 5,000 Customer Milestone",
    summary: "South African emergency lender celebrates helping over 5,000 customers with transparent, responsible lending practices.",
    category: "Company News",
    downloadUrl: "/press/releases/5000-customers-milestone.pdf"
  },
  {
    date: "2023-12-10",
    title: "BlueTag Loans Launches Enhanced Digital Platform",
    summary: "New online platform reduces loan approval times to 30 minutes while maintaining responsible lending standards.",
    category: "Product Launch",
    downloadUrl: "/press/releases/digital-platform-launch.pdf"
  },
  {
    date: "2023-09-22",
    title: "BlueTag Loans Wins 'Best Customer Service' Award",
    summary: "Recognition for outstanding customer support and transparent lending practices in South African fintech industry.",
    category: "Awards",
    downloadUrl: "/press/releases/customer-service-award.pdf"
  },
  {
    date: "2023-06-15",
    title: "BlueTag Loans Expands Emergency Loan Services",
    summary: "Company increases loan amounts up to R15,000 to better serve South Africans during financial emergencies.",
    category: "Service Expansion",
    downloadUrl: "/press/releases/service-expansion.pdf"
  }
];

const mediaKit = [
  {
    title: "Company Logos",
    description: "High-resolution BlueTag Loans logos in various formats",
    icon: PhotoIcon,
    items: ["PNG (transparent)", "JPG (white background)", "SVG (vector)", "Brand guidelines"]
  },
  {
    title: "Executive Photos",
    description: "Professional headshots of company leadership",
    icon: UserGroupIcon,
    items: ["CEO Sarah Johnson", "CTO Michael Chen", "High-resolution images", "Usage guidelines"]
  },
  {
    title: "Company Fact Sheet",
    description: "Key statistics and company information",
    icon: DocumentTextIcon,
    items: ["Company overview", "Key statistics", "Timeline", "Contact information"]
  },
  {
    title: "Product Information",
    description: "Details about our emergency loan services",
    icon: TrophyIcon,
    items: ["Service overview", "Loan features", "Process explanation", "Customer benefits"]
  }
];

const mediaContacts = [
  {
    name: "Sarah Johnson",
    title: "CEO & Founder",
    email: "sarah.johnson@bluetagloans.co.za",
    phone: "065 866 9404",
    expertise: "Company vision, industry trends, responsible lending"
  },
  {
    name: "Michael Chen",
    title: "CTO & Co-Founder",
    email: "michael.chen@bluetagloans.co.za",
    phone: "065 866 9404",
    expertise: "Technology, digital transformation, fintech innovation"
  },
  {
    name: "Media Relations",
    title: "Press Inquiries",
    email: "media@bluetagloans.co.za",
    phone: "065 866 9404",
    expertise: "General press inquiries, interview requests, media kits"
  }
];

const companyFacts = [
  { label: "Founded", value: "2020" },
  { label: "Headquarters", value: "Mabopane, Pretoria" },
  { label: "Customers Served", value: "5,000+" },
  { label: "Total Loans Provided", value: "R50M+" },
  { label: "Average Approval Time", value: "30 minutes" },
  { label: "Customer Satisfaction", value: "98%" },
  { label: "NCR Registration", value: "NCRCP12345" },
  { label: "Employees", value: "25+" }
];

export default function PressPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <NewspaperIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Press & Media Center
            </h1>
            <p className="text-xl md:text-2xl text-indigo-100 mb-8 max-w-3xl mx-auto">
              Latest news, press releases, and media resources about BlueTag Loans. 
              Your source for company updates and industry insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-indigo-600 hover:bg-gray-50">
                Download Media Kit
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-indigo-600">
                Contact Media Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Latest Press Releases
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest news and developments from BlueTag Loans.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {pressReleases.map((release, index) => (
              <Card key={index} variant="elevated">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
                          {release.category}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(release.date).toLocaleDateString('en-ZA', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{release.title}</h3>
                      <p className="text-gray-600">{release.summary}</p>
                    </div>
                    <div className="mt-4 md:mt-0 md:ml-6">
                      <Button variant="outline" size="sm">
                        <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Media Kit */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Media Kit & Resources
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Download logos, photos, and company information for your media coverage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {mediaKit.map((kit, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow" variant="elevated">
                <div className="mx-auto w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                  <kit.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{kit.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{kit.description}</p>
                <ul className="space-y-1 mb-6">
                  {kit.items.map((item, idx) => (
                    <li key={idx} className="text-xs text-gray-500">• {item}</li>
                  ))}
                </ul>
                <Button size="sm" variant="outline" className="w-full">
                  Download
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Facts */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Company at a Glance
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Key facts and figures about BlueTag Loans for your reference.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {companyFacts.map((fact, index) => (
              <Card key={index} className="p-6 text-center" variant="elevated">
                <div className="text-2xl font-bold text-indigo-600 mb-2">{fact.value}</div>
                <div className="text-sm text-gray-600">{fact.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Media Contacts */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Media Contacts
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get in touch with our team for interviews, quotes, and additional information.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {mediaContacts.map((contact, index) => (
              <Card key={index} className="p-6" variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{contact.name}</h3>
                <p className="text-indigo-600 font-medium mb-4">{contact.title}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-3">
                    <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{contact.email}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <PhoneIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{contact.phone}</span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Expertise:</h4>
                  <p className="text-xs text-gray-600">{contact.expertise}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-indigo-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need More Information?
            </h2>
            <p className="text-xl text-indigo-100 mb-8">
              Our media team is ready to assist with interviews, additional resources, and story development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" className="bg-white text-indigo-600 hover:bg-gray-50">
                <MicrophoneIcon className="w-5 h-5 mr-2" />
                Request Interview
              </Button>
              <Button size="xl" variant="primary" className="border-2 border-white text-white hover:bg-white hover:text-indigo-600">
                <EnvelopeIcon className="w-5 h-5 mr-2" />
                Contact Media Team
              </Button>
            </div>
            <p className="text-sm text-indigo-200 mt-6">
              Response within 24 hours • High-resolution assets available • Expert commentary
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
