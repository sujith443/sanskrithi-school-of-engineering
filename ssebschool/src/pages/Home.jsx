import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Stats from '../components/ui/Stats.jsx';
import LogoCloud from '../components/ui/LogoCloud.jsx';
import logos from '../data/recruiters.js';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>SSB — Sanskrithi School of Business, Puttaparthi</title>
        <meta name="description" content="Premier business school in Puttaparthi, Andhra Pradesh offering industry-integrated MBA and PGDM programs with excellent placement records." />
        <meta name="keywords" content="MBA Puttaparthi, PGDM Andhra Pradesh, Business School, Sanskrithi School of Business, Management Education" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollegeOrUniversity',
          'name': 'Sanskrithi School of Business',
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': 'Puttaparthi',
            'addressRegion': 'Andhra Pradesh',
            'addressCountry': 'India'
          },
          'url': 'https://ssb.edu.in',
          'description': 'Premier business school offering MBA and PGDM programs'
        })}</script>
      </Helmet>

      {/* Enhanced Hero Section */}
      <section className="relative hero-section flex items-center justify-center overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0">
          {/* Primary gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-base via-base-light to-base"></div>
          
          {/* Animated mesh gradients */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-brand/15 via-accent-primary/10 to-transparent rounded-full blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-accent-secondary/10 via-brand/15 to-transparent rounded-full blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-accent-warm/10 to-accent-primary/10 rounded-full blur-2xl opacity-30 animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Enhanced Hero Content */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              {/* Location Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-brand/20 to-accent-primary/20 border border-brand/30 mb-8 backdrop-blur-sm"
              >
                <div className="w-3 h-3 bg-accent-primary rounded-full mr-3 animate-pulse"></div>
                <span className="text-brand-light tracking-wider uppercase text-sm font-semibold">
                  🏛️ Puttaparthi • Andhra Pradesh
                </span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8"
              >
                <span className="text-white block">Inspire.</span>
                <span className="text-white block">Innovate.</span>
                <span className="bg-gradient-to-r from-brand-light via-accent-primary to-emerald-400 bg-clip-text text-transparent block">
                  Lead.
                </span>
              </motion.h1>

              {/* Enhanced Description */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-text-soft max-w-2xl leading-relaxed mb-10"
              >
                At <strong className="text-white font-semibold">Sanskrithi School of Business</strong>, we nurture future leaders through 
                industry-integrated MBA and PGDM programs in the spiritual heart of India - Puttaparthi.
              </motion.p>

              {/* Enhanced CTA Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-6 mb-12"
              >
                <Button 
                  glow 
                  as="a" 
                  href="/admissions" 
                  className="bg-gradient-to-r from-accent-primary via-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-700 text-xl px-10 py-5 relative group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="relative flex items-center gap-3">
                    <span className="text-2xl">🚀</span> 
                    Start Your Journey
                  </span>
                </Button>
                
                <Button 
                  className="bg-surface-2/80 text-white hover:bg-surface-3 border-2 border-border-medium hover:border-brand/40 text-xl px-10 py-5 backdrop-blur-sm" 
                  as="a" 
                  href="/programs"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-2xl">📚</span> 
                    Explore Programs
                  </span>
                </Button>
              </motion.div>

              {/* Enhanced Quick Stats */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-3 gap-8"
              >
                {[
                  { value: '95%+', label: 'Placement Success', icon: '📈' },
                  { value: '₹16L', label: 'Highest Package', icon: '💰' },
                  { value: '200+', label: 'Industry Partners', icon: '🤝' }
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-brand-light to-accent-primary bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                      {stat.value}
                    </div>
                    <div className="text-sm text-text-dim font-medium flex items-center justify-center gap-2">
                      <span>{stat.icon}</span>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Enhanced Hero Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              {/* Main Hero Image */}
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass border-2 border-border-medium shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=900&fit=crop&crop=center" 
                  alt="Modern business education at SSB Puttaparthi campus" 
                  className="w-full h-full object-cover" 
                  loading="lazy" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base/70 via-transparent to-transparent"></div>
                
                {/* Campus Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-surface-glass backdrop-blur-2xl border border-border-light rounded-2xl px-6 py-4">
                    <h3 className="text-white font-bold text-lg mb-2">Modern Campus in Spiritual City</h3>
                    <p className="text-text-soft">World-class facilities in the divine city of Puttaparthi</p>
                  </div>
                </div>
              </div>

              {/* Enhanced Floating Elements */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -top-6 -right-6 bg-gradient-to-r from-accent-primary to-emerald-600 text-white rounded-2xl px-6 py-4 shadow-2xl font-semibold backdrop-blur-sm border border-emerald-400/30"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <div className="text-lg">#IndustryReady</div>
                    <div className="text-xs opacity-80">Learning by Doing</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -bottom-8 -left-8 bg-gradient-to-r from-brand to-brand-dark text-white rounded-2xl px-6 py-4 shadow-2xl backdrop-blur-sm border border-brand/30"
              >
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-accent-primary rounded-full animate-pulse"></div>
                  <div>
                    <div className="font-semibold">15+ Years</div>
                    <div className="text-xs opacity-80">of Excellence</div>
                  </div>
                </div>
              </motion.div>

              {/* Background Accents */}
              <div className="absolute top-12 right-12 w-32 h-32 bg-gradient-to-br from-accent-warm/20 to-accent-primary/20 rounded-full blur-2xl"></div>
              <div className="absolute bottom-12 left-12 w-24 h-24 bg-gradient-to-tr from-brand/20 to-accent-secondary/20 rounded-full blur-xl"></div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-text-dim">
            <span className="text-sm font-medium">Discover More</span>
            <div className="w-6 h-10 border-2 border-text-dim rounded-full flex justify-center">
              <div className="w-1 h-3 bg-text-dim rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Enhanced Why Choose SSB Section */}
      <section className="container section-spacing">
        <SectionHeader 
          eyebrow="Why Choose SSB Puttaparthi" 
          title="Excellence rooted in tradition, innovation for tomorrow" 
          subtitle="Experience world-class business education in the spiritual capital of India, where ancient wisdom meets modern business practices." 
          center 
        />
        
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            { 
              title: 'Spiritual Heritage', 
              description: 'Learn in the divine city of Puttaparthi, where Sri Sathya Sai Baba\'s teachings inspire ethical leadership and value-based business practices.',
              icon: '🕉️',
              color: 'from-accent-gold to-amber-600',
              image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop'
            },
            { 
              title: 'Industry Integration', 
              description: 'Live projects with Fortune 500 companies, regular CEO interactions, and internships that transform students into industry-ready professionals.',
              icon: '🏢',
              color: 'from-brand to-brand-dark',
              image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'
            },
            { 
              title: 'Holistic Development', 
              description: 'Beyond academics - leadership workshops, cultural programs, sports, and community service that shape well-rounded business leaders.',
              icon: '🌟',
              color: 'from-accent-primary to-emerald-600',
              image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop'
            },
          ].map((feature, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="card group relative overflow-hidden"
            >
              {/* Feature Image */}
              <div className="absolute top-0 left-0 right-0 h-40 overflow-hidden rounded-t-lg opacity-70 group-hover:opacity-90 transition-opacity">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-base/20 to-base/90"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10 pt-32">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 text-2xl shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-white font-bold text-2xl mb-4 leading-tight">{feature.title}</h3>
                <p className="text-text-soft leading-relaxed text-lg">{feature.description}</p>
              </div>
              
              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-lg`}></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Enhanced Location Advantage Section */}
      <section className="container section-spacing">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
          >
            <SectionHeader 
              eyebrow="Puttaparthi Advantage" 
              title="Where serenity meets ambition" 
              subtitle="Study in India's most peaceful and spiritually enriching environment, just 3 hours from Bangalore's tech hub."
            />
            
            <div className="space-y-6 mt-8">
              {[
                { icon: '🌿', title: 'Serene Environment', desc: 'Pollution-free campus for focused learning' },
                { icon: '🛡️', title: 'Safe & Secure', desc: 'One of India\'s safest educational destinations' },
                { icon: '🚄', title: 'Well Connected', desc: 'Easy access to Bangalore, Hyderabad & Chennai' },
                { icon: '🎯', title: 'Focused Learning', desc: 'Distraction-free environment for academics' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-1 transition-colors"
                >
                  <div className="text-2xl">{item.icon}</div>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-1">{item.title}</h4>
                    <p className="text-text-soft">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass border-2 border-border-medium">
              <img 
                src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=750&fit=crop" 
                alt="Peaceful Puttaparthi landscape and SSB campus" 
                className="w-full h-full object-cover" 
                loading="lazy" 
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-accent-warm to-amber-600 text-white rounded-2xl px-6 py-4 shadow-2xl">
              <div className="text-center">
                <div className="text-2xl font-bold">Divine City</div>
                <div className="text-sm">Puttaparthi, AP</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Industry Partners Section */}
      <section className="container section-spacing">
        <SectionHeader 
          eyebrow="Industry Partners" 
          title="Trusted by India's leading companies" 
          subtitle="Our strong industry partnerships ensure students get real-world exposure and excellent placement opportunities."
          center 
        />
        <div className="mt-16">
          <LogoCloud logos={logos} />
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="container section-spacing">
        <div className="relative glass rounded-3xl p-12 border-2 border-border-medium overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand via-accent-primary to-accent-secondary"></div>
          </div>
          
          <div className="relative z-10">
            <SectionHeader 
              title="Our Impact in Numbers"
              subtitle="Transforming careers and building industry leaders since 2008"
              center 
            />
            
            <Stats 
              items={[
                { value: '2000+', label: 'Successful Alumni', icon: '🎓' },
                { value: '95%+', label: 'Placement Success', icon: '📈' },
                { value: '₹16L', label: 'Highest Package', icon: '💰' },
                { value: '200+', label: 'Hiring Partners', icon: '🤝' },
              ]} 
            />
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="container section-spacing">
        <SectionHeader 
          eyebrow="Success Stories" 
          title="Where our graduates shine" 
          subtitle="From Puttaparthi to global boardrooms - our alumni are making their mark across industries." 
          center 
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {[
            {
              name: 'Priya Sharma',
              role: 'Product Manager',
              company: 'Microsoft India',
              batch: 'MBA 2022',
              image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
              quote: 'SSB\'s industry-focused curriculum and the peaceful environment of Puttaparthi helped me develop both technical skills and inner strength.',
              achievement: '40% salary hike'
            },
            {
              name: 'Rajesh Kumar',
              role: 'Founder & CEO',
              company: 'TechStart Solutions',
              batch: 'PGDM 2021',
              image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
              quote: 'The entrepreneurship focus at SSB and the spiritual atmosphere of Puttaparthi gave me the confidence to start my own venture.',
              achievement: '₹50Cr valuation'
            },
            {
              name: 'Anitha Reddy',
              role: 'VP Finance',
              company: 'HDFC Bank',
              batch: 'MBA 2020',
              image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
              quote: 'The values-based education at SSB shaped not just my career but my character. Puttaparthi teaches you humility along with ambition.',
              achievement: 'Youngest VP'
            }
          ].map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group relative overflow-hidden"
            >
              {/* Profile Section */}
              <div className="flex items-start gap-4 mb-6">
                <div className="relative">
                  <img 
                    src={story.image} 
                    alt={`${story.name} - SSB Alumni`}
                    className="w-16 h-16 rounded-full object-cover border-3 border-accent-primary shadow-lg"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-accent-primary to-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    ✓
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-lg">{story.name}</h4>
                  <p className="text-accent-primary font-semibold">{story.role}</p>
                  <p className="text-text-dim text-sm">{story.company} • {story.batch}</p>
                </div>
                <div className="text-right">
                  <div className="text-accent-warm font-bold text-sm">{story.achievement}</div>
                </div>
              </div>
              
              {/* Quote */}
              <blockquote className="text-text-soft leading-relaxed italic mb-4">
                "{story.quote}"
              </blockquote>
              
              {/* Achievement Badge */}
              <div className="flex items-center gap-2 text-sm">
                <span className="text-accent-primary">🏆</span>
                <span className="text-text-dim">Success Story</span>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-accent-primary/10 to-transparent rounded-bl-3xl group-hover:from-accent-primary/20 transition-all duration-300"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="container pb-20">
        <div className="relative card bg-gradient-to-br from-brand/20 via-accent-primary/15 to-accent-secondary/20 border-brand/30 overflow-hidden">
          {/* Enhanced Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-accent-primary via-brand to-transparent rounded-full transform translate-x-48 -translate-y-48"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-accent-warm via-accent-primary to-transparent rounded-full transform -translate-x-40 translate-y-40"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-brand to-accent-secondary rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10 text-center py-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-accent-primary/20 to-emerald-500/20 border border-accent-primary/30 backdrop-blur-sm">
              <div className="w-3 h-3 bg-accent-primary rounded-full animate-pulse"></div>
              <span className="text-accent-primary font-semibold uppercase tracking-wider text-sm">
                Admissions Open 2024-26
              </span>
            </div>
            
            {/* Main CTA Content */}
            <h3 className="text-white text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Ready to Transform Your Future?
            </h3>
            <p className="text-text-soft text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Join the next generation of ethical business leaders at India's most unique B-School 
              in the heart of Puttaparthi.
            </p>
            
            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
              {[
                { icon: '🎓', title: 'Limited Seats', desc: 'Only 180 seats available' },
                { icon: '⏰', title: 'Early Bird Benefits', desc: 'Apply now for scholarships' },
                { icon: '🌟', title: 'Unique Experience', desc: 'Spiritual + Academic growth' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-left">
                  <span className="text-3xl">{item.icon}</span>
                  <div>
                    <div className="text-white font-semibold">{item.title}</div>
                    <div className="text-text-dim text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                as="a" 
                href="/admissions" 
                glow 
                className="bg-gradient-to-r from-accent-primary via-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-700 text-xl px-12 py-6 relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative flex items-center gap-3">
                  <span className="text-2xl">🚀</span> 
                  Apply Now - Free
                </span>
              </Button>
              
              <Button 
                as="a" 
                href="/contact" 
                className="bg-surface-2/80 text-white hover:bg-surface-3 border-2 border-border-medium hover:border-brand/40 text-lg px-10 py-6 backdrop-blur-sm"
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">📞</span> 
                  Schedule Campus Visit
                </span>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-8 text-center">
              <div className="text-text-dim text-sm mb-2">Trusted by 2000+ Alumni</div>
              <div className="flex items-center justify-center gap-6 text-text-dim text-xs">
                <span>✓ AICTE Approved</span>
                <span>✓ NAAC Accredited</span>
                <span>✓ Industry Recognized</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}