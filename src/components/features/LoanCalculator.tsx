'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatCurrency, calculateLoanPayment } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface LoanCalculatorProps {
  className?: string;
  onApplyClick?: (amount: number, term: number) => void;
}

export function LoanCalculator({ className, onApplyClick }: LoanCalculatorProps) {
  const [amount, setAmount] = useState(5000);
  const [term, setTerm] = useState(2);
  const [calculation, setCalculation] = useState({
    monthlyPayment: 0,
    totalPayment: 0,
    totalInterest: 0,
  });

  // Interest rates based on term (simplified for demo)
  const getInterestRate = (termMonths: number): number => {
    if (termMonths === 1) return 15;
    if (termMonths === 2) return 18;
    return 22;
  };

  useEffect(() => {
    const interestRate = getInterestRate(term);
    const result = calculateLoanPayment(amount, interestRate, term);
    setCalculation(result);
  }, [amount, term]);

  const handleAmountChange = (value: number) => {
    setAmount(Math.max(1000, Math.min(15000, value)));
  };

  const handleTermChange = (value: number) => {
    setTerm(Math.max(1, Math.min(3, value)));
  };

  const amountMarks = [1000, 5000, 10000, 15000];
  const termMarks = [1, 2, 3];

  return (
    <Card className={cn('w-full max-w-2xl', className)} variant="elevated">
      <CardHeader 
        title="Loan Calculator" 
        subtitle="See what your loan could cost"
      />
      <CardContent className="space-y-8">
        {/* Amount Slider */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              Loan Amount
            </label>
            <span className="text-lg font-bold text-blue-600">
              {formatCurrency(amount)}
            </span>
          </div>
          
          <div className="relative">
            <input
              type="range"
              min="1000"
              max="15000"
              step="500"
              value={amount}
              onChange={(e) => handleAmountChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              {amountMarks.map((mark) => (
                <span key={mark}>{formatCurrency(mark)}</span>
              ))}
            </div>
          </div>
          
          <div className="flex space-x-2">
            {[1000, 3000, 5000, 8000, 10000, 15000].map((preset) => (
              <button
                key={preset}
                onClick={() => setAmount(preset)}
                className={cn(
                  'px-3 py-1 text-xs rounded-full border transition-colors',
                  amount === preset
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-blue-300'
                )}
              >
                {formatCurrency(preset)}
              </button>
            ))}
          </div>
        </div>

        {/* Term Slider */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              Loan Term
            </label>
            <span className="text-lg font-bold text-green-600">
              {term} month{term > 1 ? 's' : ''}
            </span>
          </div>
          
          <div className="relative">
            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={term}
              onChange={(e) => handleTermChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              {termMarks.map((mark) => (
                <span key={mark}>{mark} month{mark > 1 ? 's' : ''}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Your Loan Summary
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {formatCurrency(calculation.monthlyPayment)}
              </div>
              <div className="text-sm text-gray-600">Monthly Payment</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(calculation.totalPayment)}
              </div>
              <div className="text-sm text-gray-600">Total to Repay</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {formatCurrency(calculation.totalInterest)}
              </div>
              <div className="text-sm text-gray-600">Total Interest</div>
            </div>
          </div>
          
          <div className="text-center pt-4">
            <div className="text-sm text-gray-600 mb-2">
              Interest Rate: {getInterestRate(term)}% per annum
            </div>
            <div className="text-xs text-gray-500">
              *This is an estimate only. Final terms subject to approval.
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            fullWidth 
            size="lg"
            onClick={() => onApplyClick?.(amount, term)}
          >
            Apply for {formatCurrency(amount)}
          </Button>
          <Button 
            variant="outline" 
            fullWidth 
            size="lg"
          >
            Get Pre-Qualified
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500 pt-4 border-t border-gray-200">
          <span className="flex items-center">
            ✓ Same-day approval
          </span>
          <span className="flex items-center">
            ✓ No hidden fees
          </span>
          <span className="flex items-center">
            ✓ NCR registered
          </span>
          <span className="flex items-center">
            ✓ Secure & confidential
          </span>
        </div>
      </CardContent>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #1e40af;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #1e40af;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </Card>
  );
}

export default LoanCalculator;
