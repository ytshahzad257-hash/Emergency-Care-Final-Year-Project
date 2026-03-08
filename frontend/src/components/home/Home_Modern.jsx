import React from 'react';
import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function Home_Modern() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Statistics Section */}
      <StatisticsSection />

      {/* Call to Action Section */}
      <CTASection />
    </div>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-900 via-primary-900 to-secondary-900 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-slideInLeft">
            <Badge variant="primary" size="md" icon="⚡">
              Fast, Reliable, Professional
            </Badge>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Emergency Care{' '}
                <span className="text-gradient">When You Need It Most</span>
              </h1>
              <p className="text-lg md:text-xl text-dark-300 leading-relaxed">
                Get rapid emergency ambulance response with real-time location tracking,
                instant driver dispatch, and professional medical care available 24/7.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/fillform" className="flex-1 sm:flex-none">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  <Icon icon="mdi:phone" className="text-lg" />
                  Request Ambulance
                </Button>
              </Link>
              <Link to="/about" className="flex-1 sm:flex-none">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:bg-opacity-10">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-8 border-t border-white border-opacity-20">
              <div>
                <p className="text-3xl font-bold text-primary-400">24/7</p>
                <p className="text-sm text-dark-300">Available Always</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-secondary-400">5 min</p>
                <p className="text-sm text-dark-300">Avg. Response</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary-400">100%</p>
                <p className="text-sm text-dark-300">Reliable Service</p>
              </div>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="relative animate-slideInRight">
            <div className="relative">
              {/* Gradient Background Shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl blur-2xl opacity-30"></div>

              {/* Ambulance Illustration */}
              <div className="relative bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 border border-white border-opacity-20">
                <div className="text-center space-y-6">
                  <div className="text-8xl mb-4 animate-bounce">
                    🚑
                  </div>
                  <div className="space-y-2">
                    <p className="text-xl font-bold text-white">Fast Response</p>
                    <p className="text-dark-300">Real-time ambulance tracking</p>
                  </div>
                  <div className="pt-6 border-t border-white border-opacity-20 space-y-3">
                    <div className="flex items-center justify-center gap-2 text-success">
                      <Icon icon="mdi:check-circle" className="text-lg" />
                      <span className="text-sm">Professional Drivers</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-success">
                      <Icon icon="mdi:check-circle" className="text-lg" />
                      <span className="text-sm">Medical Equipment</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-success">
                      <Icon icon="mdi:check-circle" className="text-lg" />
                      <span className="text-sm">GPS Enabled</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Features Section
function FeaturesSection() {
  const features = [
    {
      icon: 'mdi:map-marker-radius',
      title: 'Real-Time Location',
      description:
        'Automatic location tracking with GPS integration for accurate emergency response and quick driver dispatch.',
    },
    {
      icon: 'mdi:lightning-bolt',
      title: 'Instant Booking',
      description:
        'One-click emergency request booking with pre-filled contact information for maximum speed.',
    },
    {
      icon: 'mdi:car-side',
      title: 'Professional Fleet',
      description:
        'Verified and trained ambulance drivers with well-maintained vehicles and medical equipment.',
    },
    {
      icon: 'mdi:clock-outline',
      title: '24/7 Availability',
      description:
        'Round-the-clock emergency response service available every single day of the year.',
    },
    {
      icon: 'mdi:shield-check',
      title: 'Secure & Safe',
      description:
        'Your personal data is encrypted and protected with industry-leading security protocols.',
    },
    {
      icon: 'mdi:hospital-box',
      title: 'Medical Care',
      description:
        'Experienced medical professionals ready to provide first aid and emergency care assistance.',
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4 animate-fadeIn">
          <Badge variant="secondary" size="md" className="justify-center">
            Features
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900">
            Why Choose <span className="text-gradient">eCare</span>
          </h2>
          <p className="text-lg text-dark-600">
            Experience the best emergency ambulance service with cutting-edge technology and
            professional care.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              variant="default"
              className="group animate-slideInUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon
                  icon={feature.icon}
                  className="text-3xl text-primary-600 group-hover:text-secondary-600 transition-colors"
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-dark-900 mb-2 group-hover:text-primary-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-dark-600 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Arrow */}
              <Link to="/about" className="mt-4 flex items-center gap-2 text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-secondary-600">
                <span className="text-sm font-medium">Learn more</span>
                <Icon icon="mdi:arrow-right" className="text-lg" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const services = [
    {
      icon: '🚑',
      title: 'Emergency Dispatch',
      description: 'Instant ambulance dispatch based on your location and emergency priority level.',
    },
    {
      icon: '👨‍⚕️',
      title: 'Medical Support',
      description: 'Professional medical staff trained to handle all types of emergency situations.',
    },
    {
      icon: '📍',
      title: 'GPS Tracking',
      description: 'Real-time ambulance tracking so you know exactly when help will arrive.',
    },
    {
      icon: '📱',
      title: 'Mobile App',
      description: 'User-friendly mobile application for quick access to emergency services.',
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-dark-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4 animate-fadeIn">
          <Badge variant="primary" size="md" className="justify-center">
            Services
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg text-dark-600">
            Comprehensive emergency response solutions designed for your peace of mind.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              variant="bordered"
              className="p-8 animate-slideInUp hover:border-primary-600"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-dark-900 mb-3">
                {service.title}
              </h3>
              <p className="text-dark-600 text-base leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Statistics Section
function StatisticsSection() {
  const stats = [
    { value: '10K+', label: 'Lives Saved' },
    { value: '500+', label: 'Ambulances' },
    { value: '99.9%', label: 'Uptime' },
    { value: '5 min', label: 'Avg Response' },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary-600 to-secondary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-slideInUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                {stat.value}
              </p>
              <p className="text-white text-opacity-90 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Call to Action Section
function CTASection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 animate-slideInUp">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900">
          In an Emergency? <span className="text-gradient">Act Now</span>
        </h2>
        <p className="text-lg md:text-xl text-dark-600 max-w-2xl mx-auto">
          Every second counts. Click below to request an ambulance immediately or contact us
          through your preferred channel.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Link to="/fillform">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              <Icon icon="mdi:phone-fast" className="text-lg" />
              Request Now
            </Button>
          </Link>
          <Link to="/about">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <Icon icon="mdi:information" className="text-lg" />
              More Info
            </Button>
          </Link>
        </div>

        {/* Emergency Contact */}
        <div className="pt-12 border-t border-dark-200">
          <p className="text-dark-600 mb-4">Emergency Hotline:</p>
          <a
            href="tel:911"
            className="text-4xl md:text-5xl font-bold text-danger hover:text-red-700 transition-colors"
          >
            911
          </a>
          <p className="text-dark-600 mt-2">Available 24/7</p>
        </div>
      </div>
    </section>
  );
}
