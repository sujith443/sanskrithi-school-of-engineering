import React, { useEffect } from 'react';

export default function Syllabus() {
  useEffect(() => {
    window.location.href = 'https://sanskrithibschool.com/assets/docs/Syllabus.pdf';
  }, []);
  return (
    <div className="container py-12">
      <p className="text-text-soft">Redirecting to Syllabus PDF…</p>
    </div>
  );
}