import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold mb-4">AI Fitness Trainer</h3>
            <p className="text-gray-300 mb-4">
              Your personal AI-powered fitness companion for achieving your health and wellness goals.
            </p>
            <p className="text-sm text-gray-400">
              © {currentYear} AI Fitness Trainer. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Diet Plans</li>
              <li>Workout Plans</li>
              <li>Progress Tracking</li>
              <li>AI Recommendations</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>Made with ❤️ for a healthier lifestyle</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;