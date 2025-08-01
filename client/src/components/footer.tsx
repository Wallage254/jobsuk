import { Crown } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Crown className="text-crown-gold text-2xl" />
              <span className="text-xl font-bold">CrownOpportunities</span>
            </div>
            <p className="text-gray-400 mb-4">
              The UK's premier job board connecting talented professionals with exceptional opportunities across Britain.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                <i className="fab fa-facebook text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">For Job Seekers</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/jobs" className="hover:text-white transition duration-200">Browse Jobs</Link></li>
              <li><a href="#" className="hover:text-white transition duration-200">Career Advice</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">CV Builder</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Salary Guide</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">For Employers</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition duration-200">Post a Job</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Employer Services</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Contact Sales</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition duration-200">About Us</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Terms of Service</a></li>
              <li><Link href="/contact" className="hover:text-white transition duration-200">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 CrownOpportunities Ltd. All rights reserved. Registered in England and Wales.</p>
        </div>
      </div>
    </footer>
  );
}
