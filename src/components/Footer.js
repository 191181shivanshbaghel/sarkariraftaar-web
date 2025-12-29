import Link from 'next/link';
import { Facebook, Twitter, Youtube, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Column 1: About */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Sarkari<span className="text-yellow-400">Raftaar</span></h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              India's fastest platform for Sarkari Naukri updates, Admit Cards, Results, and Free Mock Tests. 
              खासकर मध्य प्रदेश (MP) की भर्तियों के लिए नंबर 1 वेबसाइट।
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-yellow-400">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/#gk-quiz" className="hover:text-white">GK Quiz Zone</Link></li>
              <li><Link href="#" className="hover:text-white">Latest Jobs</Link></li>
              <li><Link href="#" className="hover:text-white">Syllabus</Link></li>
              <li><Link href="#" className="hover:text-white">Answer Keys</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal (AdSense ke liye zaroori) */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-yellow-400">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-white">About Us</Link></li>
              <li><Link href="#" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white">Disclaimer</Link></li>
              <li><Link href="#" className="hover:text-white">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-yellow-400">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <Link href="#" className="bg-red-600 p-2 rounded-full hover:bg-red-700 transition"><Youtube size={20} /></Link>
              <Link href="#" className="bg-blue-500 p-2 rounded-full hover:bg-blue-600 transition"><Facebook size={20} /></Link>
              <Link href="#" className="bg-pink-600 p-2 rounded-full hover:bg-pink-700 transition"><Instagram size={20} /></Link>
              <Link href="#" className="bg-blue-400 p-2 rounded-full hover:bg-blue-500 transition"><Twitter size={20} /></Link>
            </div>
            <div className="flex items-center text-gray-400 text-sm gap-2">
              <Mail size={16} /> support@sarkariraftaar.com
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} SarkariRaftaar. All rights reserved. | Made with ❤️ in India.</p>
        </div>
      </div>
    </footer>
  );
}