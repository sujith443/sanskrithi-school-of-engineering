import React from 'react';
import Input from '../components/ui/Input.jsx';
import Textarea from '../components/ui/Textarea.jsx';
import Button from '../components/ui/Button.jsx';

export default function Contact() {
  return (
    <div className="container py-12">
      <h1 className="text-white text-2xl font-semibold">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-8 mt-6">
        <form className="space-y-3">
          <Input placeholder="Your name" />
          <Input type="email" placeholder="Email" />
          <Textarea placeholder="Message" />
          <Button type="submit">Send</Button>
        </form>
        <div className="card">
          <h3 className="text-white font-medium">Campus</h3>
          <p className="text-text-soft mt-2">Anantapur, Andhra Pradesh, India</p>
          <iframe
            title="map"
            className="mt-4 rounded-2xl w-full h-64"
            loading="lazy"
            src="https://maps.google.com/maps?q=anantapur&t=&z=13&ie=UTF8&iwloc=&output=embed"
          ></iframe>
        </div>
      </div>
    </div>
  );
}