'use client';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [leads, setLeads] = useState([]);
  useEffect(() => {
    setLeads(JSON.parse(localStorage.getItem('garageLeads') || '[]').reverse());
  }, []);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Garage Door Leads</h1>
      {leads.map(l => (
        <div key={l.id} className="bg-white p-4 mb-3 rounded shadow">
          <strong>{l.name}</strong> — {l.phone}<br />
          {l.address}<br />
          <span className="text-sm font-medium">{l.problem} • {l.urgency}</span>
        </div>
      ))}
      {leads.length === 0 && <p>No leads yet.</p>}
      <a href="/" className="text-orange-600">← Back</a>
    </div>
  );
}
