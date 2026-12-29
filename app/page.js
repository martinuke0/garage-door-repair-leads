'use client';
import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({ name: '', phone: '', address: '', problem: 'Broken spring', urgency: 'Today' });
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const leads = JSON.parse(localStorage.getItem('garageLeads') || '[]');
    leads.push({ ...form, id: Date.now() });
    localStorage.setItem('garageLeads', JSON.stringify(leads));
    setSent(true);
  };

  if (sent) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow text-center max-w-sm">
        <h2 className="text-2xl font-bold text-orange-600">Request Sent</h2>
        <p className="mt-2">A tech will call you within 15 minutes during business hours.</p>
        <a href="/dashboard" className="block mt-4 text-orange-600 underline">View leads</a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <header className="bg-orange-600 text-white py-6">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold">Garage Door Repair Fort Lauderdale</h1>
          <p className="mt-1">Same-day service • Licensed & insured • Free estimate</p>
        </div>
      </header>

      <main className="max-w-md mx-auto p-6">
        <form onSubmit={onSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-xl font-semibold">Get Fixed Today</h2>
          <input required placeholder="Name" className="w-full border p-3 rounded" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input required placeholder="Phone" className="w-full border p-3 rounded" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          <input required placeholder="Address" className="w-full border p-3 rounded" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
          <select className="w-full border p-3 rounded" value={form.problem} onChange={e => setForm({...form, problem: e.target.value})}>
            <option>Broken spring</option>
            <option>Opener not working</option>
            <option>Door off track</option>
            <option>Cable snapped</option>
            <option>Other / Not sure</option>
          </select>
          <select className="w-full border p-3 rounded" value={form.urgency} onChange={e => setForm({...form, urgency: e.target.value})}>
            <option>ASAP / Emergency</option>
            <option>Today</option>
            <option>Tomorrow</option>
          </select>
          <button className="w-full bg-orange-600 text-white py-3 rounded font-semibold">Request Service</button>
        </form>
      </main>
    </div>
  );
}
