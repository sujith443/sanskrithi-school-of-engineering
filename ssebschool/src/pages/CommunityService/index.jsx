import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../../components/ui/SectionHeader';

export default function CommunityService() {
  return (
    <div className="main-content">
      <div className="section-spacing">
        <div className="container">
          <SectionHeader
            title="Community Service"
            subtitle="Social responsibility and community outreach"
            description="Building better communities through service and engagement"
          />
          
          <div className="space-y-section">
            <div className="panel">
              <h2>Our Commitment to Society</h2>
              <p>
                At SSB Puttaparthi, we believe in giving back to society and creating positive 
                impact in our communities. Our community service initiatives are designed to 
                instill social responsibility in our students while addressing real societal needs.
              </p>
            </div>

            <div className="panel">
              <h2>Our Programs</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/community-service/ncc" className="card hover:shadow-lg transition-shadow">
                  <h3 className="text-[var(--brand)] hover:text-[var(--brand-dark)]">National Cadet Corps (NCC)</h3>
                  <p>Building disciplined citizens through military training and character development.</p>
                </Link>
                <Link to="/community-service/nss" className="card hover:shadow-lg transition-shadow">
                  <h3 className="text-[var(--brand)] hover:text-[var(--brand-dark)]">National Service Scheme (NSS)</h3>
                  <p>Fostering social consciousness and community service among students.</p>
                </Link>
                <Link to="/community-service/green-club" className="card hover:shadow-lg transition-shadow">
                  <h3 className="text-[var(--brand)] hover:text-[var(--brand-dark)]">Green Club</h3>
                  <p>Promoting environmental awareness and sustainable practices.</p>
                </Link>
                <Link to="/community-service/unnat-bharat-abhiyaan" className="card hover:shadow-lg transition-shadow">
                  <h3 className="text-[var(--brand)] hover:text-[var(--brand-dark)]">Unnat Bharat Abhiyaan</h3>
                  <p>Connecting higher education with rural communities for development.</p>
                </Link>
                <Link to="/community-service/ek-bharat-srestha-bharat" className="card hover:shadow-lg transition-shadow">
                  <h3 className="text-[var(--brand)] hover:text-[var(--brand-dark)]">Ek Bharat Shreshtha Bharat</h3>
                  <p>Fostering unity in diversity through cultural exchange.</p>
                </Link>
                <Link to="/community-service/viksit-bharat-2047" className="card hover:shadow-lg transition-shadow">
                  <h3 className="text-[var(--brand)] hover:text-[var(--brand-dark)]">Viksit Bharat @2047</h3>
                  <p>Contributing to India's vision of becoming a developed nation by 2047.</p>
                </Link>
              </div>
            </div>


            <div className="panel">
              <h2>Student Involvement</h2>
              <p>
                We encourage all students to participate in community service activities 
                as part of their holistic development. These experiences help students 
                develop empathy, leadership skills, and a sense of social responsibility.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[var(--brand)] mb-2">100%</div>
                  <p className="text-sm">Student Participation</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[var(--brand)] mb-2">50+</div>
                  <p className="text-sm">Projects Annually</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[var(--brand)] mb-2">1000+</div>
                  <p className="text-sm">Lives Impacted</p>
                </div>
              </div>
            </div>

            <div className="panel">
              <h2>Get Involved</h2>
              <p>
                If you're interested in joining our community service initiatives or 
                partnering with us for social projects, we welcome your participation. 
                Together, we can create meaningful change in our communities.
              </p>
              <div className="mt-4">
                <p><strong>Contact NSS Coordinator:</strong></p>
                <p>Email: nss@ssbputtaparthi.edu.in</p>
                <p>Phone: +91-XXXX-XXXXXX</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}