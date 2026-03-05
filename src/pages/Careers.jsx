import React from 'react';
import { Briefcase, Heart, Coffee, Users, Zap, Search } from 'lucide-react';
import Button from '../components/ui/Button';

const Careers = () => {
    return (
        <div className="flex flex-col">
            {/* Hero */}
            <section className="bg-primary-600 text-white py-20 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Join the Revolution</h1>
                    <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8">
                        Build the future with us. We are looking for passionate individuals to join our growing team.
                    </p>
                    <Button size="lg" className="bg-white text-primary-600 hover:bg-secondary-50 border-none">
                        View Openings
                    </Button>
                </div>
            </section>

            {/* Culture & Benefits */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-secondary-900 mb-4">Why Work With Us?</h2>
                        <p className="text-secondary-600 max-w-2xl mx-auto">We offer more than just a job; we offer a career path filled with growth and opportunities.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <Heart className="h-6 w-6 text-red-500" />, title: "Health & Wellness", desc: "Comprehensive health insurance and wellness programs." },
                            { icon: <Coffee className="h-6 w-6 text-amber-500" />, title: "Flexible Work", desc: "Remote-friendly culture and flexible working hours." },
                            { icon: <Zap className="h-6 w-6 text-yellow-500" />, title: "Learning & Growth", desc: "Annual budget for conferences, courses, and books." },
                            { icon: <Users className="h-6 w-6 text-blue-500" />, title: "Great Team", desc: "Work with some of the best minds in the industry." },
                            { icon: <Briefcase className="h-6 w-6 text-purple-500" />, title: "Competitive Pay", desc: "Above-market salary and performance bonuses." },
                            { icon: <Search className="h-6 w-6 text-green-500" />, title: "Innovation", desc: "Work on cutting-edge technologies and challenging projects." }
                        ].map((item, index) => (
                            <div key={index} className="p-6 rounded-xl border border-secondary-100 hover:shadow-lg transition-shadow duration-300">
                                <div className="bg-secondary-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold text-secondary-900 mb-2">{item.title}</h3>
                                <p className="text-secondary-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section className="py-20 bg-secondary-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-secondary-900 mb-12 text-center">Open Positions</h2>
                    <div className="space-y-4">
                        {[
                            { role: "Senior Frontend Developer", type: "Full-time", location: "Remote", dept: "Engineering" },
                            { role: "Backend Engineer (Node.js)", type: "Full-time", location: "San Francisco, CA", dept: "Engineering" },
                            { role: "UI/UX Designer", type: "Full-time", location: "Remote", dept: "Design" },
                            { role: "Product Manager", type: "Full-time", location: "New York, NY", dept: "Product" },
                            { role: "DevOps Engineer", type: "Contract", location: "Remote", dept: "Operations" }
                        ].map((job, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl border border-secondary-200 flex flex-col sm:flex-row justify-between items-center hover:border-primary-300 transition-colors cursor-pointer group">
                                <div className="mb-4 sm:mb-0">
                                    <h3 className="text-xl font-bold text-secondary-900 group-hover:text-primary-600 transition-colors">{job.role}</h3>
                                    <div className="flex space-x-4 text-sm text-secondary-500 mt-1">
                                        <span>{job.dept}</span>
                                        <span>•</span>
                                        <span>{job.type}</span>
                                        <span>•</span>
                                        <span>{job.location}</span>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">Apply Now</Button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
