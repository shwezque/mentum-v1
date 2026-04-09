'use client';

import React, { useState } from 'react';
import { Shield, Users, MessageSquare, DollarSign, CheckCircle, XCircle, Clock, Search, Filter } from 'lucide-react';
import { cn } from '@/utils/cn';
import toast from 'react-hot-toast';

interface PendingAdvisor {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  company: string;
  submittedAt: Date;
  status: 'pending' | 'approved' | 'rejected';
  linkedinUrl?: string;
  documents: {
    resume: boolean;
    idVerification: boolean;
    photo: boolean;
  };
}

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'overview' | 'advisors' | 'messages' | 'payments'>('overview');
  const [selectedAdvisor, setSelectedAdvisor] = useState<PendingAdvisor | null>(null);

  // Mock data
  const stats = {
    totalAdvisors: 156,
    pendingApprovals: 12,
    activeUsers: 1234,
    monthlyRevenue: 45600,
  };

  const pendingAdvisors: PendingAdvisor[] = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      jobTitle: 'Senior Product Manager',
      company: 'Amazon',
      submittedAt: new Date('2024-01-18'),
      status: 'pending',
      linkedinUrl: 'https://linkedin.com/in/johnsmith',
      documents: {
        resume: true,
        idVerification: true,
        photo: true,
      },
    },
    {
      id: '2',
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily.j@example.com',
      jobTitle: 'CTO',
      company: 'TechStartup Inc',
      submittedAt: new Date('2024-01-19'),
      status: 'pending',
      linkedinUrl: 'https://linkedin.com/in/emilyjohnson',
      documents: {
        resume: true,
        idVerification: false,
        photo: true,
      },
    },
  ];

  const handleApprove = (advisor: PendingAdvisor) => {
    toast.success(`${advisor.firstName} ${advisor.lastName} has been approved as an advisor!`);
    // Update advisor status
  };

  const handleReject = (advisor: PendingAdvisor) => {
    toast.error(`${advisor.firstName} ${advisor.lastName}'s application has been rejected.`);
    // Update advisor status
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8" />
              <h1 className="text-2xl font-bold">Mentum Admin</h1>
            </div>
            <button className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 sm:gap-8 overflow-x-auto scrollbar-hide">
            {[
              { key: 'overview', label: 'Overview', icon: Shield },
              { key: 'advisors', label: 'Advisors', icon: Users },
              { key: 'messages', label: 'Messages', icon: MessageSquare },
              { key: 'payments', label: 'Payments', icon: DollarSign },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={cn(
                  "flex items-center gap-2 py-4 px-3 sm:px-2 border-b-2 font-medium transition-colors whitespace-nowrap flex-shrink-0 min-h-[56px]",
                  activeTab === tab.key
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                )}
              >
                <tab.icon className="w-5 h-5" />
                <span className="text-sm sm:text-base">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 text-blue-600" />
                <span className="text-sm text-gray-500">Total</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.totalAdvisors}</p>
              <p className="text-sm text-gray-600 mt-1">Active Advisors</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <Clock className="w-8 h-8 text-yellow-600" />
                <span className="text-sm text-gray-500">Pending</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.pendingApprovals}</p>
              <p className="text-sm text-gray-600 mt-1">Awaiting Approval</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 text-green-600" />
                <span className="text-sm text-gray-500">Active</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.activeUsers}</p>
              <p className="text-sm text-gray-600 mt-1">Platform Users</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <DollarSign className="w-8 h-8 text-green-600" />
                <span className="text-sm text-gray-500">Monthly</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">${stats.monthlyRevenue.toLocaleString()}</p>
              <p className="text-sm text-gray-600 mt-1">Revenue</p>
            </div>
          </div>
        )}

        {/* Advisors Tab */}
        {activeTab === 'advisors' && (
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Pending Advisor Applications</h2>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search advisors..."
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>
                </div>
              </div>
            </div>

            <div className="divide-y">
              {pendingAdvisors.map((advisor) => (
                <div key={advisor.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-lg font-semibold text-gray-600">
                          {advisor.firstName[0]}{advisor.lastName[0]}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {advisor.firstName} {advisor.lastName}
                        </h3>
                        <p className="text-sm text-gray-600">{advisor.jobTitle} at {advisor.company}</p>
                        <p className="text-sm text-gray-500">{advisor.email}</p>
                        
                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">Documents:</span>
                            <div className="flex items-center gap-1">
                              <div className={cn(
                                "w-6 h-6 rounded-full flex items-center justify-center",
                                advisor.documents.resume ? "bg-green-100" : "bg-red-100"
                              )}>
                                {advisor.documents.resume ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600" />
                                )}
                              </div>
                              <div className={cn(
                                "w-6 h-6 rounded-full flex items-center justify-center",
                                advisor.documents.idVerification ? "bg-green-100" : "bg-red-100"
                              )}>
                                {advisor.documents.idVerification ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600" />
                                )}
                              </div>
                              <div className={cn(
                                "w-6 h-6 rounded-full flex items-center justify-center",
                                advisor.documents.photo ? "bg-green-100" : "bg-red-100"
                              )}>
                                {advisor.documents.photo ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600" />
                                )}
                              </div>
                            </div>
                          </div>
                          {advisor.linkedinUrl && (
                            <a
                              href={advisor.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-600 hover:underline"
                            >
                              View LinkedIn
                            </a>
                          )}
                          <span className="text-sm text-gray-500">
                            Submitted: {advisor.submittedAt.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedAdvisor(advisor)}
                        className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                      >
                        Review
                      </button>
                      <button
                        onClick={() => handleApprove(advisor)}
                        className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(advisor)}
                        className="px-3 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Message Moderation</h2>
            <p className="text-gray-600">Monitor and moderate conversations between users and advisors.</p>
            {/* Add message moderation interface */}
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Payment Management</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700">Today's Revenue</p>
                  <p className="text-2xl font-bold text-green-900">$1,250</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">Active Subscriptions</p>
                  <p className="text-2xl font-bold text-blue-900">89</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-purple-700">Avg. Transaction</p>
                  <p className="text-2xl font-bold text-purple-900">$156</p>
                </div>
              </div>
              {/* Add payment transaction table */}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}