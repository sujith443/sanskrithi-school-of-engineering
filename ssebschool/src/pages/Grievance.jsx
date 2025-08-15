import React from 'react';
import Input from '../components/ui/Input.jsx';
import Textarea from '../components/ui/Textarea.jsx';
import Button from '../components/ui/Button.jsx';

export default function Grievance() {
  return (
    <div className="container py-12">
      <h1 className="text-white text-2xl font-semibold">Grievance Redressal</h1>
      <p className="text-text-soft mt-2">Report grievances with complete confidentiality. Our committee will respond within 72 hours.</p>
      <form className="mt-6 grid md:grid-cols-2 gap-4">
        <Input placeholder="Full Name" required />
        <Input type="email" placeholder="Email" required />
        <Input placeholder="Phone" />
        <Input placeholder="Department" />
        <div className="md:col-span-2"><Textarea placeholder="Describe your grievance" required /></div>
        <div><Button type="submit">Submit</Button></div>
      </form>
    </div>
  );
}