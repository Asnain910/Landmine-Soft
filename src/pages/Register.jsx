import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, Code2, Phone, MapPin, GraduationCap, Briefcase, Building2, Calendar } from 'lucide-react';
import Button from '../components/ui/Button';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        location: '',
        college: '',
        degree: '',
        passingYear: '',
        cgpa: '',
        city: '',
        pincode: '',
        company: '',
        position: '',
        salary: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Register attempt:', formData);
        // Add registration logic here
    };

    return (
        <div className="min-h-screen pt-20 pb-10 flex items-center justify-center bg-secondary-50">
            <div className="max-w-2xl w-full bg-white p-8 rounded-2xl shadow-xl border border-secondary-100">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-2 mb-6">
                        <div className="bg-primary-600 p-1.5 rounded-lg">
                            <Code2 className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-secondary-900">
                            Landmine<span className="text-primary-600">Soft</span>
                        </span>
                    </Link>
                    <h2 className="text-2xl font-bold text-secondary-900">Create Account</h2>
                    <p className="text-secondary-600 mt-2">Join us and start your journey</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-4 border-b border-secondary-100 pb-2">Personal Details</h3>
                        </div>

                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-1">Full Name *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-1">Email Address *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-secondary-700 mb-1">Phone *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Phone className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-secondary-700 mb-1">Location (State) *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <MapPin className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="text"
                                    id="location"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="e.g. Telangana"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Address Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="city" className="block text-sm font-medium text-secondary-700 mb-1">City *</label>
                            <input
                                type="text"
                                id="city"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                placeholder="e.g. Hyderabad"
                            />
                        </div>
                        <div>
                            <label htmlFor="pincode" className="block text-sm font-medium text-secondary-700 mb-1">Pincode *</label>
                            <input
                                type="text"
                                id="pincode"
                                name="pincode"
                                value={formData.pincode}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                placeholder="e.g. 500001"
                            />
                        </div>
                    </div>

                    {/* Education */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-4 border-b border-secondary-100 pb-2 mt-2">Education</h3>
                        </div>
                        <div className="md:col-span-2">
                            <label htmlFor="college" className="block text-sm font-medium text-secondary-700 mb-1">College Name *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <GraduationCap className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="text"
                                    id="college"
                                    name="college"
                                    value={formData.college}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="University / College Name"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="degree" className="block text-sm font-medium text-secondary-700 mb-1">Degree *</label>
                            <input
                                type="text"
                                id="degree"
                                name="degree"
                                value={formData.degree}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                placeholder="e.g. B.Tech"
                            />
                        </div>
                        <div>
                            <label htmlFor="passingYear" className="block text-sm font-medium text-secondary-700 mb-1">Year of Passing *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Calendar className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="text"
                                    id="passingYear"
                                    name="passingYear"
                                    value={formData.passingYear}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="e.g. 2023"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="cgpa" className="block text-sm font-medium text-secondary-700 mb-1">CGPA *</label>
                            <input
                                type="text"
                                id="cgpa"
                                name="cgpa"
                                value={formData.cgpa}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                placeholder="e.g. 8.5"
                            />
                        </div>
                    </div>

                    {/* Work Experience (Optional) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-4 border-b border-secondary-100 pb-2 mt-2">Work Experience (Optional)</h3>
                        </div>
                        <div>
                            <label htmlFor="company" className="block text-sm font-medium text-secondary-700 mb-1">Current Company</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Building2 className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="e.g. Landmine Soft"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="position" className="block text-sm font-medium text-secondary-700 mb-1">Current Position</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Briefcase className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="text"
                                    id="position"
                                    name="position"
                                    value={formData.position}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="e.g. Developer"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="salary" className="block text-sm font-medium text-secondary-700 mb-1">Current Salary</label>
                            <input
                                type="text"
                                id="salary"
                                name="salary"
                                value={formData.salary}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                placeholder="e.g. 6 LPA"
                            />
                        </div>
                    </div>

                    {/* Security */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-4 border-b border-secondary-100 pb-2 mt-2">Security</h3>
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-secondary-700 mb-1">Password *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-secondary-700 mb-1">Confirm Password *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-secondary-400" />
                                </div>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                    </div>

                    <Button type="submit" className="w-full justify-center">Sign Up</Button>
                </form>

                <div className="mt-6 text-center text-sm text-secondary-600">
                    Already have an account? <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700">Log in</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
