import React from 'react';
import { Users, Target, Heart, Award, CheckCircle2 } from 'lucide-react';

const About = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="bg-secondary-900 text-white py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary-600 rounded-full blur-3xl opacity-20"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Innovating for a Digital Future</h1>
                        <p className="text-xl text-secondary-300 leading-relaxed">
                            We are a team of passionate developers, designers, and strategists dedicated to transforming businesses through technology.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="p-8 rounded-2xl bg-secondary-50 border border-secondary-100">
                            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                                <Target className="h-6 w-6 text-primary-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-secondary-900 mb-4">Our Mission</h2>
                            <p className="text-secondary-600 leading-relaxed">
                                To empower businesses with scalable, efficient, and user-centric software solutions that drive growth and operational excellence. We strive to make high-quality technology accessible to startups and enterprises alike.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-secondary-50 border border-secondary-100">
                            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                                <Award className="h-6 w-6 text-primary-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-secondary-900 mb-4">Our Vision</h2>
                            <p className="text-secondary-600 leading-relaxed">
                                To be a global leader in software innovation, recognized for our commitment to quality, integrity, and client success. We envision a world where technology seamlessly solves complex human problems.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What Problems We Solve */}
            <section className="py-20 bg-secondary-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-secondary-900 mb-4">Solving Real-World Problems</h2>
                        <p className="text-secondary-600 max-w-2xl mx-auto">We don't just write code; we solve business challenges.</p>
                    </div>

                    <div className="space-y-6 max-w-4xl mx-auto">
                        {[
                            { problem: "Inefficient workflows", solution: "Custom automation tools to streamline operations." },
                            { problem: "Outdated legacy systems", solution: "Modernization and migration to cloud-native architectures." },
                            { problem: "Poor user engagement", solution: "Intuitive UI/UX redesigns that delight users." },
                            { problem: "Scalability issues", solution: "Robust backend systems built to handle millions of users." }
                        ].map((item, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-secondary-100 flex items-start space-x-4">
                                <div className="mt-1 bg-green-100 p-1.5 rounded-full">
                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-secondary-900 mb-1">{item.problem}</h3>
                                    <p className="text-secondary-600">{item.solution}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 bg-secondary-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-12 text-center">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { title: "Integrity", desc: "We are honest and transparent in all our dealings." },
                            { title: "Innovation", desc: "We constantly push the boundaries of what is possible." },
                            { title: "Quality", desc: "We never compromise on the quality of our code or design." },
                            { title: "Collaboration", desc: "We believe in the power of teamwork and client partnership." }
                        ].map((val, i) => (
                            <div key={i} className="text-center border border-secondary-700 p-6 rounded-xl bg-secondary-800/50">
                                <Heart className="h-8 w-8 text-primary-500 mx-auto mb-4" />
                                <h3 className="text-xl font-bold mb-2">{val.title}</h3>
                                <p className="text-secondary-400 text-sm">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-secondary-900 mb-12 text-center">Meet Our Team</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: "John Doe", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" },
                            { name: "Jane Smith", role: "CTO", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" },
                            { name: "Mike Johnson", role: "Lead Developer", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" },
                            { name: "Sarah Wilson", role: "Lead Designer", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" }
                        ].map((member, index) => (
                            <div key={index} className="group">
                                <div className="relative overflow-hidden rounded-xl mb-4 aspect-square">
                                    <img
                                        src={member.img}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                        <div className="text-white">
                                            <p className="font-bold">{member.name}</p>
                                            <p className="text-sm text-secondary-200">{member.role}</p>
                                        </div>
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold text-secondary-900">{member.name}</h3>
                                <p className="text-primary-600 text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
