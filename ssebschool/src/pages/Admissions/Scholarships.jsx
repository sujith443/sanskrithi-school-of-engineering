import React from 'react';
import SectionHeader from '../../components/ui/SectionHeader';
import Card from '../../components/ui/Card';

export default function AcademicScholarships() {
  const scholarshipPrograms = [
    {
      name: "Sai Prudent Scholarship Program",
      coverage: "Up to 50%",
      type: "Merit-based",
      icon: "🏆",
      eligibility: [
        "Entrance exam score above 90 percentile",
        "Minimum 75% in graduation",
        "No income bar"
      ],
      benefits: [
        "Tuition fee waiver up to 50%",
        "Priority in hostel allocation",
        "Mentorship opportunities"
      ],
      applicationProcess: "Automatic consideration during admission",
      renewal: "Maintained with 75% academic performance"
    },
    {
      name: "Need-based Financial Assistance",
      coverage: "25-30%",
      type: "Need-based",
      icon: "🤝",
      eligibility: [
        "Family income below ₹3 lakhs per annum",
        "Valid income certificate",
        "Minimum 60% in graduation"
      ],
      benefits: [
        "Partial tuition fee waiver",
        "Free study materials",
        "Subsidized meal facility"
      ],
      applicationProcess: "Submit income documents with application",
      renewal: "Annual income verification required"
    },
    {
      name: "Sports Excellence Scholarship",
      coverage: "20%",
      type: "Sports-based",
      icon: "⚽",
      eligibility: [
        "State/National level sports representation",
        "Valid sports certificates",
        "Minimum 60% in graduation"
      ],
      benefits: [
        "Fee concession",
        "Sports facility access",
        "Flexible academic schedule for competitions"
      ],
      applicationProcess: "Submit sports achievements certificates",
      renewal: "Continued sports participation"
    },
    {
      name: "Academic Excellence Award",
      coverage: "15%",
      type: "Academic Merit",
      icon: "📚",
      eligibility: [
        "Above 85% marks in graduation",
        "Gold medalist or university topper",
        "Strong academic record"
      ],
      benefits: [
        "Tuition fee discount",
        "Research project opportunities",
        "Faculty mentorship"
      ],
      applicationProcess: "Submit academic transcripts",
      renewal: "Maintain academic excellence"
    },
    {
      name: "Women Empowerment Scholarship",
      coverage: "10%",
      type: "Gender-based",
      icon: "👩‍🎓",
      eligibility: [
        "Female candidates",
        "From rural/semi-urban areas",
        "Minimum 65% in graduation"
      ],
      benefits: [
        "Fee reduction",
        "Leadership development programs",
        "Industry networking sessions"
      ],
      applicationProcess: "Submit domicile certificate",
      renewal: "Academic progress maintenance"
    },
    {
      name: "Alumni Referral Scholarship",
      coverage: "5%",
      type: "Referral-based",
      icon: "👥",
      eligibility: [
        "Referred by SSB alumni",
        "Alumni in good standing",
        "Meeting basic admission criteria"
      ],
      benefits: [
        "Application fee waiver",
        "Alumni mentor assignment",
        "Industry connections"
      ],
      applicationProcess: "Alumni recommendation letter",
      renewal: "One-time benefit"
    }
  ];

  const applicationSteps = [
    {
      step: "1",
      title: "Check Eligibility",
      description: "Review scholarship criteria and ensure you meet the requirements"
    },
    {
      step: "2", 
      title: "Prepare Documents",
      description: "Gather all required certificates and supporting documents"
    },
    {
      step: "3",
      title: "Apply During Admission",
      description: "Submit scholarship application along with admission form"
    },
    {
      step: "4",
      title: "Assessment & Selection",
      description: "Committee reviews applications and selects recipients"
    },
    {
      step: "5",
      title: "Award Notification",
      description: "Scholarship recipients are notified with admission offers"
    }
  ];

  const documents = {
    general: [
      "Completed scholarship application form",
      "Academic transcripts and certificates",
      "Entrance exam score card",
      "Passport size photographs",
      "Identity proof (Aadhaar/PAN/Passport)"
    ],
    needBased: [
      "Income certificate from competent authority",
      "Bank statements of parents/guardians",
      "Employment certificate or business proof",
      "Ration card/BPL certificate (if applicable)"
    ],
    sports: [
      "Sports achievements certificates",
      "Participation certificates in competitions", 
      "Coach recommendation letter",
      "Medical fitness certificate"
    ],
    academic: [
      "University rank certificate",
      "Gold medal/award certificates",
      "Research project reports (if any)",
      "Faculty recommendation letters"
    ]
  };

  return (
    <div className="main-content">
      <div className="section-spacing">
        <div className="container">
          <SectionHeader
            title="Scholarships & Financial Aid"
            subtitle="Empowering Dreams Through Education"
            description="Comprehensive scholarship programs to make quality education accessible"
          />
          
          <div className="space-y-section">
            {/* Overview */}
            <Card className="text-center bg-gradient-to-r from-[var(--surface-1)] to-[var(--surface-2)]">
              <h2 className="text-3xl font-bold gradient-text mb-4">Making Education Accessible</h2>
              <p className="text-[var(--text-soft)] text-lg mb-6">
                At Sanskrithi School of Business, we believe financial constraints should never limit your potential. 
                Our comprehensive scholarship program supports deserving students across various categories.
              </p>
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="text-center">
                  <span className="text-4xl font-bold text-[var(--text)]">₹50L+</span>
                  <p className="text-[var(--text-soft)]">Annual Scholarship Fund</p>
                </div>
                <div className="text-center">
                  <span className="text-4xl font-bold text-[var(--text)]">60%</span>
                  <p className="text-[var(--text-soft)]">Students Receive Aid</p>
                </div>
                <div className="text-center">
                  <span className="text-4xl font-bold text-[var(--text)]">6</span>
                  <p className="text-[var(--text-soft)]">Scholarship Categories</p>
                </div>
              </div>
            </Card>

            {/* Scholarship Programs */}
            <div>
              <h2 className="text-3xl font-bold text-[var(--text)] text-center mb-8">Available Scholarship Programs</h2>
              <div className="grid lg:grid-cols-2 gap-8">
                {scholarshipPrograms.map((scholarship, i) => (
                  <Card key={i} className="hover:scale-[1.02] transition-transform">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-light)] flex items-center justify-center text-3xl">
                        {scholarship.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-bold text-[var(--text)]">{scholarship.name}</h3>
                          <span className="px-3 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full text-sm font-bold">
                            {scholarship.coverage}
                          </span>
                        </div>
                        <span className="inline-block px-3 py-1 bg-[var(--surface-2)] text-[var(--text-soft)] rounded-full text-xs">
                          {scholarship.type}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-[var(--text)] mb-2 flex items-center gap-2">
                          <span className="text-[var(--accent)]">✓</span>
                          Eligibility Criteria
                        </h4>
                        <ul className="text-[var(--text-soft)] text-sm space-y-1">
                          {scholarship.eligibility.map((criteria, j) => (
                            <li key={j} className="flex items-start gap-2">
                              <span className="text-[var(--accent)] mt-1">•</span>
                              {criteria}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-[var(--text)] mb-2 flex items-center gap-2">
                          <span className="text-[var(--accent)]">🎁</span>
                          Benefits
                        </h4>
                        <ul className="text-[var(--text-soft)] text-sm space-y-1">
                          {scholarship.benefits.map((benefit, j) => (
                            <li key={j} className="flex items-start gap-2">
                              <span className="text-[var(--accent)] mt-1">•</span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-[var(--border-light)]">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-[var(--text-soft)] mb-1">Application</p>
                            <p className="text-[var(--text)] font-medium">{scholarship.applicationProcess}</p>
                          </div>
                          <div>
                            <p className="text-[var(--text-soft)] mb-1">Renewal</p>
                            <p className="text-[var(--text)] font-medium">{scholarship.renewal}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Application Process */}
            <Card>
              <h2 className="text-2xl font-bold text-[var(--text)] mb-6 flex items-center gap-3">
                <span className="text-3xl">📋</span>
                Application Process
              </h2>
              <div className="grid gap-6">
                {applicationSteps.map((step, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-[var(--surface-1)] border border-[var(--border-light)]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--brand-light)] flex items-center justify-center text-white font-bold flex-shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--text)] mb-1">{step.title}</h4>
                      <p className="text-[var(--text-soft)]">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Required Documents */}
            <Card>
              <h2 className="text-2xl font-bold text-[var(--text)] mb-6 flex items-center gap-3">
                <span className="text-3xl">📄</span>
                Required Documents
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)] mb-4 flex items-center gap-2">
                    <span className="text-[var(--accent)]">📋</span>
                    General Documents
                  </h3>
                  <ul className="space-y-2">
                    {documents.general.map((doc, i) => (
                      <li key={i} className="flex items-start gap-3 text-[var(--text-soft)]">
                        <span className="text-[var(--brand)] mt-1">•</span>
                        {doc}
                      </li>
                    ))}
                  </ul>

                  <h3 className="text-lg font-semibold text-[var(--text)] mb-4 mt-6 flex items-center gap-2">
                    <span className="text-[var(--accent)]">🤝</span>
                    Need-based Scholarship
                  </h3>
                  <ul className="space-y-2">
                    {documents.needBased.map((doc, i) => (
                      <li key={i} className="flex items-start gap-3 text-[var(--text-soft)]">
                        <span className="text-[var(--brand)] mt-1">•</span>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)] mb-4 flex items-center gap-2">
                    <span className="text-[var(--accent)]">⚽</span>
                    Sports Scholarship
                  </h3>
                  <ul className="space-y-2">
                    {documents.sports.map((doc, i) => (
                      <li key={i} className="flex items-start gap-3 text-[var(--text-soft)]">
                        <span className="text-[var(--brand)] mt-1">•</span>
                        {doc}
                      </li>
                    ))}
                  </ul>

                  <h3 className="text-lg font-semibold text-[var(--text)] mb-4 mt-6 flex items-center gap-2">
                    <span className="text-[var(--accent)]">📚</span>
                    Academic Excellence
                  </h3>
                  <ul className="space-y-2">
                    {documents.academic.map((doc, i) => (
                      <li key={i} className="flex items-start gap-3 text-[var(--text-soft)]">
                        <span className="text-[var(--brand)] mt-1">•</span>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            {/* Important Dates */}
            <Card>
              <h2 className="text-2xl font-bold text-[var(--text)] mb-6 flex items-center gap-3">
                <span className="text-3xl">📅</span>
                Important Dates 2025
              </h2>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { title: "Applications Open", date: "Dec 2024", desc: "Scholarship applications accepted" },
                  { title: "Document Submission", date: "Mar 2025", desc: "Last date for document upload" },
                  { title: "Selection Process", date: "Apr 2025", desc: "Committee evaluation period" },
                  { title: "Results Declaration", date: "May 2025", desc: "Scholarship awards announced" }
                ].map((item, i) => (
                  <div key={i} className="text-center p-4 rounded-lg bg-[var(--surface-1)] border border-[var(--border-light)]">
                    <h4 className="font-semibold text-[var(--text)] mb-2">{item.title}</h4>
                    <p className="text-2xl font-bold text-[var(--text)] mb-2">{item.date}</p>
                    <p className="text-sm text-[var(--text-soft)]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Educational Loans */}
            <Card className="bg-gradient-to-r from-[var(--surface-1)] to-[var(--surface-2)]">
              <h2 className="text-2xl font-bold text-[var(--text)] mb-6 flex items-center gap-3">
                <span className="text-3xl">🏦</span>
                Education Loan Assistance
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)] mb-4">Partner Banks</h3>
                  <div className="space-y-3">
                    {[
                      "State Bank of India (SBI)",
                      "HDFC Bank",
                      "ICICI Bank", 
                      "Canara Bank",
                      "Union Bank of India"
                    ].map((bank, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[var(--surface-1)]">
                        <span className="text-[var(--accent)]">🏦</span>
                        <span className="text-[var(--text)]">{bank}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)] mb-4">Loan Features</h3>
                  <div className="space-y-3">
                    {[
                      "Up to ₹10 lakhs loan amount",
                      "Competitive interest rates",
                      "Flexible repayment options",
                      "Processing assistance provided",
                      "Moratorium during study period"
                    ].map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="text-[var(--accent)] mt-1">✓</span>
                        <span className="text-[var(--text-soft)]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Contact & Support */}
            <Card className="text-center">
              <h2 className="text-2xl font-bold text-[var(--text)] mb-4">Need Help with Scholarships?</h2>
              <p className="text-[var(--text-soft)] mb-6">Our financial aid counselors are here to guide you through the process</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <div className="text-center">
                  <p className="text-[var(--text-soft)]">Scholarships Office</p>
                  <p className="text-[var(--text)] font-semibold">scholarships@sanskrithibschool.com</p>
                  <p className="text-[var(--text)] font-semibold">+91 8555-288838</p>
                </div>
              </div>
              <div className="mt-6">
                <a 
                  href="/contact" 
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--brand)] to-[var(--brand-light)] text-white font-semibold rounded-xl hover:scale-105 transition-transform shadow-lg"
                >
                  Contact Financial Aid Team
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}