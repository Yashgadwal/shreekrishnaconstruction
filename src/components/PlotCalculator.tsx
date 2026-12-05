'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, IndianRupee, Percent, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';

interface PlotCalculatorProps {
  initialPrice?: number;
}

export default function PlotCalculator({ initialPrice = 2500000 }: PlotCalculatorProps) {
  const [propertyPrice, setPropertyPrice] = useState(initialPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [tenureYears, setTenureYears] = useState(15);
  const [interestRate, setInterestRate] = useState(8.75);

  const calculations = useMemo(() => {
    const downPayment = (propertyPrice * downPaymentPercent) / 100;
    const loanPrincipal = propertyPrice - downPayment;
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    let emi = 0;
    if (monthlyRate > 0 && totalMonths > 0) {
      emi =
        (loanPrincipal *
          monthlyRate *
          Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - loanPrincipal;

    return {
      downPayment: Math.round(downPayment),
      loanPrincipal: Math.round(loanPrincipal),
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
    };
  }, [propertyPrice, downPaymentPercent, tenureYears, interestRate]);

  const formatINR = (val: number) => {
    return '₹' + val.toLocaleString('en-IN');
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-card overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-gray-100">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-forest-800 bg-forest-50 px-2.5 py-1 rounded-full border border-forest-100 inline-block mb-1.5">
            Financial Planning
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
            <Calculator className="w-5 h-5 text-forest-900" />
            <span>Plot Loan & EMI Calculator</span>
          </h3>
          <p className="text-xs text-charcoal-muted mt-0.5">
            Estimate your monthly investment and loan eligibility for plots in Ujjain.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-charcoal-subtle">
          <ShieldCheck className="w-4 h-4 text-forest-700" />
          <span>Major Nationalized Bank Tie-Ups</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        {/* Sliders Control Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Property Value Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
                <IndianRupee className="w-3.5 h-3.5 text-forest-700" />
                <span>Plot Price</span>
              </label>
              <span className="text-base font-bold text-forest-900">
                {formatINR(propertyPrice)}
              </span>
            </div>
            <input
              type="range"
              min={1000000}
              max={10000000}
              step={100000}
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-forest-900"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>₹10 Lakhs</span>
              <span>₹50 Lakhs</span>
              <span>₹1 Crore</span>
            </div>
          </div>

          {/* Down Payment Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
                <Percent className="w-3.5 h-3.5 text-forest-700" />
                <span>Down Payment ({downPaymentPercent}%)</span>
              </label>
              <span className="text-sm font-bold text-charcoal">
                {formatINR(calculations.downPayment)}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-forest-900"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>10% (Min)</span>
              <span>25%</span>
              <span>50%</span>
            </div>
          </div>

          {/* Tenure and Interest Rate in 2 Cols */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Tenure */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-forest-700" />
                  <span>Tenure</span>
                </label>
                <span className="text-sm font-bold text-charcoal">
                  {tenureYears} Years
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={20}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-forest-900"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>5 Yrs</span>
                <span>10 Yrs</span>
                <span>20 Yrs</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
                  <Percent className="w-3.5 h-3.5 text-forest-700" />
                  <span>Interest Rate</span>
                </label>
                <span className="text-sm font-bold text-charcoal">
                  {interestRate}% p.a.
                </span>
              </div>
              <input
                type="range"
                min={7.5}
                max={12}
                step={0.25}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-forest-900"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>7.5%</span>
                <span>9.0%</span>
                <span>12.0%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Output Summary Card Column */}
        <div className="lg:col-span-5 bg-surface-muted rounded-2xl border border-gray-200/90 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle">
              Estimated Monthly Installment
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-forest-900 tracking-tight my-2">
              {formatINR(calculations.emi)}
              <span className="text-xs font-medium text-charcoal-subtle ml-1">/ month</span>
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-200 text-xs text-charcoal-muted">
              <div className="flex items-center justify-between">
                <span>Loan Principal Amount:</span>
                <span className="font-semibold text-charcoal">
                  {formatINR(calculations.loanPrincipal)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span>Initial Down Payment:</span>
                <span className="font-semibold text-charcoal">
                  {formatINR(calculations.downPayment)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span>Total Interest Payable:</span>
                <span className="font-semibold text-charcoal">
                  {formatINR(calculations.totalInterest)}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-200 text-charcoal font-bold">
                <span>Total Amount (Principal + Interest):</span>
                <span>{formatINR(calculations.totalPayment)}</span>
              </div>
            </div>
          </div>

          <div className="pt-5 mt-4">
            <a
              href="#contact"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors shadow-sm"
            >
              <span>Inquire for Plot Loan Assistance</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-300" />
            </a>
            <p className="text-[10px] text-charcoal-subtle text-center mt-2">
              Note: Calculations are indicative estimates subject to individual banking norms and credit approvals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
