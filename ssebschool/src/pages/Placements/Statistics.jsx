import React from 'react';

export default function Statistics() {
  const data = [
    { year: '2023', highest: '15 LPA', avg: '6.5 LPA' },
    { year: '2024', highest: '16 LPA', avg: '7.1 LPA' },
  ];
  return (
    <div className="container py-12">
      <h1 className="text-white text-2xl font-semibold">Placement Statistics</h1>
      <div className="overflow-x-auto mt-4">
        <table className="min-w-full text-left">
          <thead>
            <tr className="text-text-dim">
              <th className="py-2 pr-4">Year</th>
              <th className="py-2 pr-4">Highest CTC</th>
              <th className="py-2 pr-4">Average CTC</th>
            </tr>
          </thead>
          <tbody>
            {data.map((r) => (
              <tr key={r.year} className="border-t border-white/10">
                <td className="py-2 pr-4 text-white">{r.year}</td>
                <td className="py-2 pr-4 text-text-soft">{r.highest}</td>
                <td className="py-2 pr-4 text-text-soft">{r.avg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}