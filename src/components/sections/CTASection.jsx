import React from 'react';
import { Button } from '../ui/Button';

export const CTASection = () => {
  return (
    <section className="relative py-20 px-6 overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-yellow-500">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of successful students who achieved their dream IELTS scores with our proven methodology.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="secondary" size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
              Start Free Assessment
            </Button>
            <Button variant="secondary" size="lg" className="bg-gray-900 text-white hover:bg-gray-800">
              Book Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
