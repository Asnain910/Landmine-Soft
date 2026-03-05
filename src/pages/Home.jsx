import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, Shield, Smartphone } from 'lucide-react';
import Button from '../components/ui/Button';

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-b from-primary-50 to-white py-20 lg:py-32 overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-100/50 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary-100/50 rounded-full blur-3xl opacity-50"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-secondary-900 mb-6">
                            Building Digital <span className="text-primary-600">Excellence</span> for Your Business
                        </h1>
                        <p className="text-lg md:text-xl text-secondary-600 mb-8 leading-relaxed">
                            Landmine Soft delivers enterprise-grade software solutions, from stunning websites to robust mobile apps. We turn your vision into reality with cutting-edge technology.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link to="/contact">
                                <Button size="lg" className="w-full sm:w-auto">
                                    Start Your Project
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                                    Explore Services
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Hero Image / Illustration Placeholder */}
                    <div className="mt-16 md:mt-24 relative">
                        <div className="bg-secondary-900 rounded-xl shadow-2xl overflow-hidden aspect-video md:aspect-[21/9] border border-secondary-800">
                            <div className="h-full w-full flex items-center justify-center bg-secondary-800/50">
                                <p className="text-secondary-400 font-medium">High-Impact Hero Visual / Dashboard Preview</p>
                            </div>
                        </div>
                        {/* Floating Elements for depth */}
                        <div className="absolute -top-6 -left-6 bg-white p-4 rounded-lg shadow-xl border border-secondary-100 hidden md:block animate-bounce duration-3000">
                            <div className="flex items-center gap-3">
                                <div className="bg-green-100 p-2 rounded-full"><CheckCircle2 className="h-5 w-5 text-green-600" /></div>
                                <div>
                                    <p className="text-xs text-secondary-500">Project Status</p>
                                    <p className="text-sm font-bold text-secondary-900">Completed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-secondary-900 mb-4">Our Core Services</h2>
                        <p className="text-secondary-600 max-w-2xl mx-auto">We provide end-to-end software development services tailored to your business needs.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Zap className="h-6 w-6 text-white" />,
                                title: "Web Development",
                                desc: "Blazing fast, SEO-optimized websites built with React and Next.js.",
                                color: "bg-blue-500"
                            },
                            {
                                icon: <Smartphone className="h-6 w-6 text-white" />,
                                title: "Mobile App Development",
                                desc: "Native and cross-platform mobile apps that provide seamless user experiences.",
                                color: "bg-purple-500"
                            },
                            {
                                icon: <Shield className="h-6 w-6 text-white" />,
                                title: "UI/UX Design",
                                desc: "User-centric designs that are intuitive, accessible, and visually stunning.",
                                color: "bg-pink-500"
                            }
                        ].map((service, index) => (
                            <div key={index} className="p-6 rounded-xl border border-secondary-100 hover:shadow-lg transition-shadow duration-300">
                                <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mb-4`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold text-secondary-900 mb-2">{service.title}</h3>
                                <p className="text-secondary-600 mb-4">{service.desc}</p>
                                <Link to="/services" className="text-primary-600 font-medium hover:text-primary-700 flex items-center text-sm">
                                    Learn more <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-secondary-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-secondary-900 mb-6">Why Partner with Landmine Soft?</h2>
                            <div className="space-y-6">
                                {[
                                    { title: "Expert Team", desc: "Our team consists of industry veterans with years of experience." },
                                    { title: "Cutting-Edge Tech", desc: "We use the latest frameworks and tools to ensure scalability." },
                                    { title: "On-Time Delivery", desc: "We respect deadlines and deliver quality work on time." },
                                    { title: "24/7 Support", desc: "Dedicated support team to assist you whenever you need." }
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start space-x-4">
                                        <div className="bg-white p-2 rounded-full shadow-sm mt-1">
                                            <CheckCircle2 className="h-5 w-5 text-primary-600" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-secondary-900">{item.title}</h4>
                                            <p className="text-secondary-600">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-secondary-100">
                                <div className="space-y-6">
                                    <div className="h-4 bg-secondary-100 rounded w-3/4"></div>
                                    <div className="h-4 bg-secondary-100 rounded w-full"></div>
                                    <div className="h-4 bg-secondary-100 rounded w-5/6"></div>
                                    <div className="h-32 bg-secondary-50 rounded-lg flex items-center justify-center">
                                        <p className="text-secondary-400 font-mono text-sm">Code Quality Metric: A++</p>
                                    </div>
                                </div>
                            </div>
                            {/* Decoration */}
                            <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-primary-100 rounded-2xl"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technologies */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-secondary-900 mb-12">Technologies We Master</h2>
                    <div className="flex flex-wrap justify-center gap-8 items-center grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                        {['React', 'Node.js', 'Python', 'AWS', 'Docker', 'Figma'].map((tech) => (
                            <div key={tech} className="px-6 py-3 bg-secondary-50 rounded-lg border border-secondary-200 font-semibold text-secondary-600">
                                {tech}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-secondary-900 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <h2 className="text-3xl font-bold text-center mb-16">What Our Clients Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                quote: "Landmine Soft transformed our business with their exceptional web solution. Highly recommended!",
                                author: "Sarah Johnson",
                                role: "CEO, TechStart"
                            },
                            {
                                quote: "Professional, timely, and innovative. The team went above and beyond our expectations.",
                                author: "David Lee",
                                role: "CTO, InnovateX"
                            },
                            {
                                quote: "The best development partner we've worked with. Their attention to detail is unmatched.",
                                author: "Emily Chen",
                                role: "Founder, GreenLife"
                            }
                        ].map((t, i) => (
                            <div key={i} className="bg-secondary-800 p-8 rounded-xl border border-secondary-700">
                                <div className="flex text-yellow-500 mb-4">
                                    {[...Array(5)].map((_, stars) => <span key={stars}>★</span>)}
                                </div>
                                <p className="text-secondary-300 mb-6 italic">"{t.quote}"</p>
                                <div>
                                    <p className="font-semibold text-white">{t.author}</p>
                                    <p className="text-sm text-secondary-500">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-primary-600">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Digital Presence?</h2>
                    <p className="text-primary-100 text-lg mb-8">Let's build something amazing together. Contact us today for a free consultation.</p>
                    <Link to="/contact">
                        <Button size="lg" className="bg-white text-primary-600 hover:bg-secondary-50 border-none">
                            Get in Touch
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
