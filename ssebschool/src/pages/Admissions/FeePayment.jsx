import React from 'react';
import SectionHeader from '../../components/ui/SectionHeader';

export default function FeePayment() {
  return (
    <div className="main-content">
      <div className="section-spacing">
        <div className="container">
          <SectionHeader
            title="Online Fee Payment"
            subtitle="Online fee payment portal"
            description="Pay your fees securely through our online portal"
          />
          
          <div className="space-y-section">
            <div className="panel">
              <h2>Fee Payment Portal</h2>
              <p>Online fee payment system will be integrated here.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}