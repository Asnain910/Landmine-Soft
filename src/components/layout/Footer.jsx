import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 mb-4">
                            <div className="bg-primary-600 p-1.5 rounded-lg">
                                <Code2 className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold tracking-tight">
                                Landmine<span className="text-primary-400">Soft</span>
                            </span>
                        </Link>
                        <p className="text-secondary-400 text-sm leading-relaxed mb-6">
                            Building the future of digital experiences with cutting-edge technology and innovative design solutions.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                                <Github className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                            <a href="mailto:hello@landminesoft.com" className="text-secondary-400 hover:text-white transition-colors">
                                <Mail className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">About Us</Link></li>
                            <li><Link to="/careers" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">Careers</Link></li>
                            <li><Link to="/services" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">Services</Link></li>
                            <li><Link to="/contact" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
                        <ul className="space-y-3">
                            <li><Link to="/services" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">Web Development</Link></li>
                            <li><Link to="/services" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">Mobile Apps</Link></li>
                            <li><Link to="/services" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">UI/UX Design</Link></li>
                            <li><Link to="/services" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">Cloud Solutions</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white">Stay Updated</h3>
                        <p className="text-secondary-400 text-sm mb-4">Subscribe to our newsletter for the latest tech trends.</p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-secondary-800 border border-secondary-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                            />
                            <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-secondary-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-secondary-500">
                    <p>&copy; {new Date().getFullYear()} Landmine Soft. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
