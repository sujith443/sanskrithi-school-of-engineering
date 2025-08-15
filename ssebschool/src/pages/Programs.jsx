import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import courses from '../data/courses.js';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Button from '../components/ui/Button.jsx';

export default function Programs() {
  const programImages = {
    mba: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
    pgdm: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
  };

  const programColors = {
    mba: "from-brand to-brand-dark",
    pgdm: "from-accent-primary to-emerald-600"
  };

  return (
    <>
      <Helmet><title>Programs — SSB Sanskrithi School of Business</title></Helmet>
      
      {/* Hero Section */}
      <section className="relative container section-spacing overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-accent-secondary/10 to-brand/10 rounded-full blur-3xl opacity-30"></div>
        
        <div className="relative z-10 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-brand/10 to-accent-primary/10 border border-brand/20 mb-6 backdrop-blur-sm">
              <span className="text-brand-light font-semibold">📚 Academic Programs</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-brand-light to-accent-primary bg-clip-text text-transparent">World-Class</span>
              <br />Business Education
            </h1>
            <p className="text-xl text-text-soft max-w-3xl mx-auto leading-relaxed">
              Choose from our industry-integrated MBA and PGDM programs designed to accelerate your career 
              with practical knowledge, leadership skills, and strong industry connections.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
            className="aspect-[16/7] rounded-3xl overflow-hidden glass border-2 border-border-medium relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&h=700&fit=crop" 
              alt="Modern business classroom with students" 
              className="w-full h-full object-cover" 
              loading="lazy" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-base/40 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-surface-glass backdrop-blur-xl border border-border-light rounded-2xl px-8 py-6">
                <h3 className="text-white font-bold text-2xl mb-2">Industry-Integrated Learning</h3>
                <p className="text-text-soft text-lg">Real projects, live cases, and mentorship from industry leaders</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Programs Overview */}
      <section className="container section-spacing">
        <SectionHeader 
          eyebrow="Our Programs" 
          title="Choose Your Path to Success" 
          subtitle="Both programs are designed with extensive industry input and proven curriculum"
          center 
        />
        
        <div className="grid lg:grid-cols-2 gap-12 mt-20">
          {courses.map((course, index) => (
            <motion.div 
              key={course.slug} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group relative overflow-hidden"
            >
              {/* Program Image */}
              <div className="relative mb-8 rounded-2xl overflow-hidden">
                <img 
                  src={programImages[course.slug]} 
                  alt={`${course.title} program - Business education at SSB`} 
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" 
                  loading="lazy" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base/60 via-transparent to-transparent"></div>
                <div className={`absolute top-4 right-4 px-4 py-2 rounded-full bg-gradient-to-r ${programColors[course.slug]} text-white font-semibold text-sm shadow-lg`}>
                  {course.duration}
                </div>
              </div>
              
              {/* Program Content */}
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${programColors[course.slug]} flex items-center justify-center text-2xl shadow-lg`}>
                    {course.slug === 'mba' ? '🎓' : '💼'}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-2xl">{course.title}</h3>
                    <p className="text-accent-primary font-medium">Intake: {course.intake}</p>
                  </div>
                </div>
                
                <p className="text-text-soft text-lg leading-relaxed mb-6">
                  {course.slug === 'mba' 
                    ? 'Comprehensive business education with specialization options and strong theoretical foundation'
                    : 'Industry-focused curriculum with hands-on learning and immediate practical application'
                  }
                </p>
                
                {/* Program Highlights */}
                <div className="space-y-3 mb-8">
                  <h4 className="text-white font-semibold text-lg mb-4">Program Highlights</h4>
                  <div className="grid gap-3">
                    {course.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent-primary rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-text-soft leading-relaxed">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    as="a" 
                    href={`/programs/${course.slug}`}
                    className={`bg-gradient-to-r ${programColors[course.slug]} hover:shadow-lg text-white flex-1`}
                  >
                    <span className="mr-2">📖</span> Learn More
                  </Button>
                  <Button 
                    as="a" 
                    href="/admissions"
                    className="bg-surface-2 text-white hover:bg-surface-3 border border-border-medium flex-1"
                  >
                    <span className="mr-2">🚀</span> Apply Now
                  </Button>
                </div>
              </div>
              
              {/* Decorative Element */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${programColors[course.slug]} opacity-10 rounded-bl-3xl group-hover:opacity-20 transition-opacity duration-300`}></div>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* Why Choose SSB Programs */}
      <section className="container section-spacing">
        <SectionHeader 
          eyebrow="Why Choose SSB" 
          title="Programs Built for Success" 
          subtitle="Discover what makes our business education programs stand out"
          center 
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {[
            {
              icon: '🏢',
              title: 'Industry Integration',
              description: 'Live projects with partner companies and regular industry interaction',
              color: 'from-brand to-brand-dark'
            },
            {
              icon: '👨‍🏫',
              title: 'Expert Faculty',
              description: 'Learn from practitioners and academics with real-world experience',
              color: 'from-accent-primary to-emerald-600'
            },
            {
              icon: '🌐',
              title: 'Global Perspective',
              description: 'International exposure through partnerships and exchange programs',
              color: 'from-accent-secondary to-purple-600'
            },
            {
              icon: '💼',
              title: 'Career Support',
              description: 'Comprehensive placement assistance and alumni network access',
              color: 'from-accent-warm to-amber-600'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card text-center group"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 text-2xl shadow-lg`}>
                {feature.icon}
              </div>
              <h3 className="text-white font-bold text-xl mb-3">{feature.title}</h3>
              <p className="text-text-soft leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="container pb-20">
        <div className="relative card bg-gradient-to-r from-brand/20 to-accent-primary/20 border-brand/30 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-accent-primary to-transparent rounded-full transform -translate-x-32 -translate-y-32"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-brand to-transparent rounded-full transform translate-x-48 translate-y-48"></div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-white text-3xl md:text-4xl font-bold mb-4">Ready to Begin Your Journey?</h3>
            <p className="text-text-soft text-xl mb-8 max-w-2xl mx-auto">
              Join hundreds of successful graduates who transformed their careers through our programs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                as="a" 
                href="/admissions" 
                glow 
                className="bg-gradient-to-r from-accent-primary to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-xl px-10 py-5"
              >
                <span className="mr-2">📝</span> Apply Now
              </Button>
              <Button 
                as="a" 
                href="/contact" 
                className="bg-surface-2 text-white hover:bg-surface-3 border border-border-medium text-lg px-8 py-4"
              >
                <span className="mr-2">💬</span> Get Information
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}