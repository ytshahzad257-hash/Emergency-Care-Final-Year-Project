import React from 'react';
import { Icon } from '@iconify/react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function About_Modern() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroSection />

      {/* Mission & Vision */}
      <MissionSection />

      {/* Features */}
      <FeaturesSection />

      {/* Team Section */}
      <TeamSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary-50 to-secondary-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 animate-slideInUp">
          <Badge variant="primary" size="md" className="justify-center">
            About eCare
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-900">
            Saving Lives, Every Day
          </h1>
          <p className="text-lg md:text-xl text-dark-600 max-w-3xl mx-auto">
            eCare is a revolutionary emergency ambulance dispatch platform designed to provide rapid,
            reliable, and professional emergency response services 24/7. We connect patients with
            nearby ambulances in seconds, not minutes.
          </p>
        </div>
      </div>
    </section>
  );
}

// Mission & Vision Section
function MissionSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Mission */}
          <Card variant="gradient" className="animate-slideInLeft">
            <div className="space-y-4">
              <div className="text-5xl mb-4">🎯</div>
              <h2 className="text-3xl font-bold text-dark-900 mb-4">Our Mission</h2>
              <p className="text-lg text-dark-700 leading-relaxed">
                To revolutionize emergency healthcare delivery by providing fast, reliable, and
                professional ambulance services through cutting-edge technology. We aim to reduce
                response times and save lives in critical emergencies.
              </p>
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-3">
                  <Icon icon="mdi:check-circle" className="text-2xl text-success" />
                  <span className="text-dark-700">Rapid response times</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon icon="mdi:check-circle" className="text-2xl text-success" />
                  <span className="text-dark-700">Professional medical staff</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon icon="mdi:check-circle" className="text-2xl text-success" />
                  <span className="text-dark-700">Advanced technology</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Vision */}
          <Card variant="gradient" className="animate-slideInRight" style={{ animationDelay: '100ms' }}>
            <div className="space-y-4">
              <div className="text-5xl mb-4">🚀</div>
              <h2 className="text-3xl font-bold text-dark-900 mb-4">Our Vision</h2>
              <p className="text-lg text-dark-700 leading-relaxed">
                To become the most trusted and innovative emergency ambulance network globally,
                leveraging AI, real-time tracking, and professional care to ensure no one is left
                waiting during their most critical moments.
              </p>
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-3">
                  <Icon icon="mdi:check-circle" className="text-2xl text-success" />
                  <span className="text-dark-700">Nationwide coverage</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon icon="mdi:check-circle" className="text-2xl text-success" />
                  <span className="text-dark-700">24/7 availability</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon icon="mdi:check-circle" className="text-2xl text-success" />
                  <span className="text-dark-700">Community trust</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Core Values
function FeaturesSection() {
  const values = [
    {
      icon: 'mdi:heart',
      title: 'Compassion',
      description: 'We care deeply about every life we touch and every emergency we respond to.',
    },
    {
      icon: 'mdi:lightning-bolt',
      title: 'Speed',
      description: 'Every second counts. Our average response time is under 5 minutes.',
    },
    {
      icon: 'mdi:shield-check',
      title: 'Reliability',
      description:
        'You can count on us. 99.9% uptime and professional service every single time.',
    },
    {
      icon: 'mdi:brain',
      title: 'Innovation',
      description:
        'We use cutting-edge technology to improve emergency response and patient care.',
    },
    {
      icon: 'mdi:group',
      title: 'Community',
      description:
        'We build lasting relationships with our community and support local healthcare.',
    },
    {
      icon: 'mdi:target',
      title: 'Excellence',
      description:
        'We strive for excellence in everything we do, from response time to patient care.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-dark-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-dark-900 mb-4">Our Core Values</h2>
          <p className="text-lg text-dark-600">
            These principles guide everything we do at eCare.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card
              key={index}
              variant="default"
              className="group animate-slideInUp hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                <Icon icon={value.icon} />
              </div>
              <h3 className="text-xl font-bold text-dark-900 mb-2 group-hover:text-primary-600 transition-colors">
                {value.title}
              </h3>
              <p className="text-dark-600">{value.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Team Section
function TeamSection() {
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Founder & CEO',
      bio: 'Emergency medicine specialist with 15+ years of experience',
    },
    {
      name: 'James Chen',
      role: 'CTO',
      bio: 'Tech innovator passionate about healthcare solutions',
    },
    {
      name: 'Maria Garcia',
      role: 'Head of Operations',
      bio: 'Operations expert dedicated to excellence and efficiency',
    },
    {
      name: 'Ahmed Hassan',
      role: 'Lead Driver Coordinator',
      bio: 'Professional driver trainer with safety expertise',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-dark-900 mb-4">Meet Our Team</h2>
          <p className="text-lg text-dark-600">
            Dedicated professionals committed to saving lives and providing excellent service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <Card
              key={index}
              variant="bordered"
              className="text-center animate-slideInUp group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold group-hover:scale-110 transition-transform">
                {member.name.charAt(0)}
              </div>
              <h3 className="text-lg font-bold text-dark-900 mb-1">{member.name}</h3>
              <p className="text-primary-600 font-semibold text-sm mb-3">{member.role}</p>
              <p className="text-dark-600 text-sm">{member.bio}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const faqs = [
    {
      question: 'How long does it take to get an ambulance?',
      answer:
        'Our average response time is under 5 minutes in urban areas and up to 20 minutes in rural areas, depending on proximity.',
    },
    {
      question: 'Is eCare available 24/7?',
      answer: 'Yes, absolutely! We provide 24/7 emergency ambulance services every single day of the year.',
    },
    {
      question: 'How do I request an ambulance?',
      answer:
        'Simply fill out the emergency form on our platform or call our hotline. Your location is auto-tracked via GPS.',
    },
    {
      question: 'What if I cannot afford ambulance services?',
      answer:
        'We work with insurance providers and offer flexible payment plans. Emergency cases are never denied service.',
    },
  ];

  const [expandedIndex, setExpandedIndex] = React.useState(null);

  return (
    <section className="py-20 md:py-32 bg-dark-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-dark-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-dark-600">
            Find answers to common questions about our services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              variant="bordered"
              className="cursor-pointer transition-all group"
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-dark-900 group-hover:text-primary-600 transition-colors">
                  {faq.question}
                </h3>
                <Icon
                  icon={
                    expandedIndex === index
                      ? 'mdi:chevron-up'
                      : 'mdi:chevron-down'
                  }
                  className="text-2xl text-primary-600 flex-shrink-0 transition-transform"
                />
              </div>
              {expandedIndex === index && (
                <p className="text-dark-600 mt-4 pt-4 border-t border-dark-200">
                  {faq.answer}
                </p>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-primary-600 to-secondary-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 animate-slideInUp">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Ready to Experience Better Emergency Care?
        </h2>
        <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto">
          Join thousands of users who trust eCare for their emergency ambulance needs.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Button
            variant="primary"
            size="lg"
            className="bg-blue-400 text-primary-600 hover:bg-dark-50 w-full sm:w-auto"
          >
            Get Started Today
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:bg-opacity-10 w-full sm:w-auto"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
