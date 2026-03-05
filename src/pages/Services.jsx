import React from 'react';
import { Smartphone, Monitor, Database, Layout, Cloud, Lock, Server, BarChart, Code2, Globe } from 'lucide-react';
import Button from '../components/ui/Button';

const Services = () => {
    const services = [
        {
            title: "Web Development",
            desc: "Custom websites built with modern frameworks like React, Next.js, and Vue. We ensure high performance, SEO optimization, and responsive design.",
            icon: <Monitor className="h-8 w-8 text-blue-500" />,
            features: ["SPA & PWA", "E-commerce Solutions", "CMS Integration"]
        },
        {
            title: "Mobile App Development",
            desc: "Native and cross-platform mobile applications for iOS and Android. We use React Native and Flutter to deliver smooth user experiences.",
            icon: <Smartphone className="h-8 w-8 text-purple-500" />,
            features: ["iOS & Android", "Cross-Platform", "App Store Optimization"]
        },
        {
            title: "UI/UX Design",
            desc: "User-centric design that focuses on usability and aesthetics. We create wireframes, prototypes, and high-fidelity mockups.",
            icon: <Layout className="h-8 w-8 text-pink-500" />,
            features: ["User Research", "Wireframing", "Prototyping"]
        },
        {
            title: "Backend & API",
            desc: "Robust backend systems and RESTful APIs built with Node.js, Python, and Go. Scalable architecture to support your business growth.",
            icon: <Server className="h-8 w-8 text-green-500" />,
            features: ["REST & GraphQL", "Database Design", "Microservices"]
        },
        {
            title: "Cloud Solutions",
            desc: "Cloud infrastructure setup and management on AWS, Azure, and Google Cloud. We help you migrate and optimize your applications for the cloud.",
            icon: <Cloud className="h-8 w-8 text-cyan-500" />,
            features: ["AWS/Azure/GCP", "DevOps & CI/CD", "Serverless"]
        },
        {
            title: "Cybersecurity",
            desc: "Protect your digital assets with our comprehensive security audit and implementation services. careful vulnerability assessment and penetration testing.",
            icon: <Lock className="h-8 w-8 text-red-500" />,
            features: ["Security Audits", "Penetration Testing", "Compliance"]
        }
    ];

    return (
        <div className="flex flex-col">
            {/* Hero */}
            <section className="bg-primary-50 py-20 text-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">Our Services</h1>
                    <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
                        We deliver top-tier software solutions designed to accelerate your business growth. From concept to deployment, we've got you covered.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-white rounded-xl p-8 border border-secondary-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                                <div className="bg-secondary-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-secondary-900 mb-4">{service.title}</h3>
                                <p className="text-secondary-600 mb-6">{service.desc}</p>
                                <ul className="space-y-2 mb-8">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center text-sm text-secondary-500">
                                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Button variant="outline" size="sm" className="w-full">
                                    View Details
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-20 bg-secondary-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-16">Our Development Process</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Discovery", desc: "We analyze your requirements and business goals." },
                            { step: "02", title: "Design", desc: "We create intuitive prototypes and system architecture." },
                            { step: "03", title: "Development", desc: "We build your solution using agile methodologies." },
                            { step: "04", title: "Support", desc: "We provide maintenance and updates post-launch." }
                        ].map((item, i) => (
                            <div key={i} className="relative">
                                <div className="text-6xl font-bold text-secondary-800 absolute -top-8 -left-4 z-0">{item.step}</div>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold mb-2 text-primary-400">{item.title}</h3>
                                    <p className="text-secondary-400">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
