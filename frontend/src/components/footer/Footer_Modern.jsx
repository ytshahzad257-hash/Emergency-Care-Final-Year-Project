import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

export default function Footer() {
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/#services' },
    { label: 'Contact', href: '/contact' },
  ];

  const services = [
    'Emergency Transport',
    'Medical Assistance',
    'Live Tracking',
    '24/7 Support',
  ];

  return (
    <footer className="bg-gray-900 text-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center shadow-lg">
                <Icon icon="mdi:ambulance" className="text-white text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-300">eCare</h3>
                <p className="text-sm text-gray-400">Emergency Response</p>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Trusted emergency ambulance services with fast response and professional care.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://facebook.com" aria-label="Facebook" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-transform transform hover:scale-110">
                <Icon icon="mdi:facebook" className="text-white" />
              </a>
              <a href="https://twitter.com" aria-label="Twitter" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-transform transform hover:scale-110">
                <Icon icon="mdi:twitter" className="text-white" />
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-transform transform hover:scale-110">
                <Icon icon="mdi:linkedin" className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-300">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-gray-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-300">Services</h4>
            <ul className="space-y-2 text-gray-400">
              {services.map((s) => (
                <li key={s} className="hover:text-white transition-colors">{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-gray-300">Contact</h4>
            <p className="text-sm text-gray-400">Kohat, Pakistan</p>
            <p className="text-sm text-gray-400 mt-2">Phone: <a href="tel:+911" className="text-primary-400">+911</a></p>
            <p className="text-sm text-gray-400">Email: <a href="mailto:info@ecare.example" className="text-primary-400">info@ecare.example</a></p>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© {year} eCare. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm">
            {/* <Link to="/privacy" className="text-gray-400 hover:text-white">Privacy</Link>
            <Link to="/terms" className="text-gray-400 hover:text-white">Terms</Link> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
