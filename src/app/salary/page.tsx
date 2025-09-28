'use client';

import React from 'react';
import Link from 'next/link';

export default function SalaryPage() {
  const sampleEnvelopes = [
    { name: 'Rent', allocated: 1200, spent: 1200, remaining: 0 },
    { name: 'Groceries', allocated: 400, spent: 250, remaining: 150 },
    { name: 'Entertainment', allocated: 200, spent: 75, remaining: 125 },
    { name: 'Savings', allocated: 500, spent: 0, remaining: 500 },
  ];

  const totalAllocated = sampleEnvelopes.reduce((sum, env) => sum + env.allocated, 0);
  const totalSpent = sampleEnvelopes.reduce((sum, env) => sum + env.spent, 0);
  const totalRemaining = totalAllocated - totalSpent;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              ← Back to Home
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Salary Management</h1>
          <p className="text-gray-600">Track your income, allocate money to different envelopes, and monitor your spending patterns.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <div className="text-6xl mb-4">🚧</div>
              <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
              <p className="text-gray-600">Income tracking, envelope budgeting, and expense management with monthly summaries.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4 text-center">Budget Summary</h3>
            <div className="flex items-center justify-center mb-4">
              <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-xl font-bold">${totalRemaining}</div>
                  <div className="text-sm text-gray-500">Remaining</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center text-sm">
              <div>
                <div className="text-gray-500">Allocated</div>
                <div className="font-semibold">${totalAllocated}</div>
              </div>
              <div>
                <div className="text-gray-500">Spent</div>
                <div className="font-semibold">${totalSpent}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Add Income / Expense</h2>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-4xl mb-2">💰</div>
                <p className="text-gray-600 text-sm">Salary management will include:</p>
                <ul className="text-sm text-gray-600 mt-2 space-y-1">
                  <li>• Income source tracking</li>
                  <li>• Envelope budgeting system</li>
                  <li>• Expense categorization</li>
                  <li>• Monthly spending summaries</li>
                  <li>• Budget vs actual analysis</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Envelopes</h2>
            <div className="space-y-3">
              {sampleEnvelopes.map((envelope, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-md">
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-medium">{envelope.name}</div>
                    <div className="text-sm font-semibold">
                      ${envelope.remaining} left
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{
                        width: `${envelope.allocated > 0 ? (envelope.spent / envelope.allocated) * 100 : 0}%`
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>${envelope.spent} spent</span>
                    <span>${envelope.allocated} allocated</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}