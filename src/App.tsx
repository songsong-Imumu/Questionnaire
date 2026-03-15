/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import html2canvas from 'html2canvas';

const data = [
  {
    label: 'Overall Ease of Use',
    avg: 3.93,
    counts: { 1: 0, 2: 1, 3: 4, 4: 5, 5: 5 }
  },
  {
    label: 'Query Accuracy',
    avg: 3.67,
    counts: { 1: 0, 2: 2, 3: 4, 4: 6, 5: 3 }
  },
  {
    label: 'Human-in-the-loop\nDisambiguation',
    avg: 4.00,
    counts: { 1: 0, 2: 1, 3: 3, 4: 6, 5: 5 }
  },
  {
    label: 'Clarity of Logical\nExplanation',
    avg: 3.87,
    counts: { 1: 0, 2: 2, 3: 3, 4: 5, 5: 5 }
  },
  {
    label: 'Satisfaction with\nResult Visualization',
    avg: 3.87,
    counts: { 1: 0, 2: 1, 3: 4, 4: 6, 5: 4 }
  },
  {
    label: 'Perceptibility of\nSystem Evolution',
    avg: 4.07,
    counts: { 1: 0, 2: 1, 3: 3, 4: 5, 5: 6 }
  }
];

const colors: Record<number, string> = {
  1: '#c2645b',
  2: '#e49b88',
  3: '#cdcdcd',
  4: '#6aa9d0',
  5: '#5894c0'
};

const legend = [
  { value: 1, label: 'Strongly disagree' },
  { value: 2, label: 'Disagree' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Agree' },
  { value: 5, label: 'Strongly agree' }
];

const TOTAL_UNITS = 22;
const CENTER_UNITS = 7;

export default function App() {
  const chartRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!chartRef.current) return;
    try {
      const canvas = await html2canvas(chartRef.current, {
        scale: 2, // Higher resolution
        backgroundColor: '#ffffff'
      });
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'chart.png';
      link.href = url;
      link.click();
    } catch (err) {
      console.error('Failed to download image', err);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-5xl flex justify-end mb-4">
        <button 
          onClick={handleDownload}
          className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 transition-colors"
        >
          Download Chart
        </button>
      </div>
      
      <div ref={chartRef} className="w-full max-w-5xl font-sans bg-white p-8 border border-transparent">
        {/* Axis Header */}
        <div className="flex items-stretch h-8 mb-2">
          <div className="w-[180px] shrink-0 pr-4"></div>
          <div className="w-[90px] shrink-0 px-2"></div>
          <div className="flex-1 relative pr-6">
            <div className="relative w-full h-full">
              <span className="absolute bottom-0 text-[15px] font-bold text-black -translate-x-1/2" style={{ left: '0%' }}>7</span>
              <span className="absolute bottom-0 text-[15px] font-bold text-black -translate-x-1/2" style={{ left: `${(CENTER_UNITS / TOTAL_UNITS) * 100}%` }}>0</span>
              <span className="absolute bottom-0 text-[15px] font-bold text-black -translate-x-1/2" style={{ left: `${(14 / TOTAL_UNITS) * 100}%` }}>7</span>
              <span className="absolute bottom-0 text-[15px] font-bold text-black -translate-x-1/2" style={{ left: '100%' }}>15</span>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Global Grid Lines */}
          <div className="absolute -top-3 -bottom-3 left-[270px] right-6 pointer-events-none z-0">
            <div className="absolute top-0 bottom-0 border-l border-gray-400" style={{ left: '0%' }}></div>
            <div className="absolute top-0 bottom-0 border-l border-gray-400" style={{ left: `${(CENTER_UNITS / TOTAL_UNITS) * 100}%` }}></div>
            <div className="absolute top-0 bottom-0 border-l border-gray-400" style={{ left: `${(14 / TOTAL_UNITS) * 100}%` }}></div>
            <div className="absolute top-0 bottom-0 border-r border-gray-400" style={{ right: '0%' }}></div>
          </div>

          <div className="border-t-2 border-black relative z-10">
            {data.map((row, i) => {
            const c1 = row.counts[1];
            const c2 = row.counts[2];
            const c3 = row.counts[3];
            const c4 = row.counts[4];
            const c5 = row.counts[5];

            const start3 = CENTER_UNITS - c3 / 2;
            const start2 = start3 - c2;
            const start1 = start2 - c1;
            const start4 = CENTER_UNITS + c3 / 2;
            const start5 = start4 + c4;

            const getStyle = (start: number, count: number, color: string) => ({
              left: `${(start / TOTAL_UNITS) * 100}%`,
              width: `${(count / TOTAL_UNITS) * 100}%`,
              backgroundColor: color,
            });

            return (
              <div key={i} className="flex items-stretch border-b-2 border-black">
                {/* Label */}
                <div className="w-[180px] py-4 pr-4 flex items-center border-r border-black shrink-0">
                  <span className="text-[17px] font-bold text-black whitespace-pre-wrap leading-snug">
                    {row.label}
                  </span>
                </div>
                
                {/* Average */}
                <div className="w-[90px] py-4 px-2 flex items-center shrink-0">
                  <span className="text-[16px] font-bold text-black">
                    avg={row.avg.toFixed(2)}
                  </span>
                </div>
                
                {/* Chart */}
                <div className="flex-1 relative py-4 pr-6 flex items-center">
                  <div className="relative h-10 w-full z-10">
                    {c1 > 0 && (
                      <div className="absolute top-0 bottom-0 flex items-center justify-center text-[15px] text-white font-bold" style={getStyle(start1, c1, colors[1])}>
                        {c1}
                      </div>
                    )}
                    {c2 > 0 && (
                      <div className="absolute top-0 bottom-0 flex items-center justify-center text-[15px] text-black font-bold" style={getStyle(start2, c2, colors[2])}>
                        {c2}
                      </div>
                    )}
                    {c3 > 0 && (
                      <div className="absolute top-0 bottom-0 flex items-center justify-center text-[15px] text-black font-bold" style={getStyle(start3, c3, colors[3])}>
                        {c3}
                      </div>
                    )}
                    {c4 > 0 && (
                      <div className="absolute top-0 bottom-0 flex items-center justify-center text-[15px] text-black font-bold" style={getStyle(start4, c4, colors[4])}>
                        {c4}
                      </div>
                    )}
                    {c5 > 0 && (
                      <div className="absolute top-0 bottom-0 flex items-center justify-center text-[15px] text-white font-bold" style={getStyle(start5, c5, colors[5])}>
                        {c5}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        </div>

        {/* Legend */}
        <div className="flex justify-between items-center mt-8 w-full flex-wrap">
          {legend.map(item => (
            <div key={item.value} className="flex items-center space-x-2">
              <div 
                className={`w-6 h-6 flex items-center justify-center text-sm font-bold ${item.value === 1 || item.value === 5 ? 'text-white' : 'text-black'}`} 
                style={{ backgroundColor: colors[item.value] }}
              >
                {item.value}
              </div>
              <span className="text-[15px] font-bold text-black">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
