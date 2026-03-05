import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Code2 } from 'lucide-react';
import Button from '../components/ui/Button';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login attempt:', formData);
        // Add login logic here
    };

    return (
        <div className="min-h-screen pt-20 pb-10 flex items-center justify-center bg-secondary-50">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-secondary-100">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-2 mb-6">
                        <div className="bg-primary-600 p-1.5 rounded-lg">
                            <Code2 className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-secondary-900">
                            Landmine<span className="text-primary-600">Soft</span>
                        </span>
                    </Link>
                    <h2 className="text-2xl font-bold text-secondary-900">Welcome Back</h2>
                    <p className="text-secondary-600 mt-2">Sign in to your account to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-1">Email Address</label>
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
                        <div className="flex justify-between items-center mb-1">
                            <label htmlFor="password" className="block text-sm font-medium text-secondary-700">Password</label>
                            <Link to="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">Forgot password?</Link>
                        </div>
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

                    <Button type="submit" className="w-full justify-center">Sign In</Button>
                </form>

                <div className="mt-6 text-center text-sm text-secondary-600">
                    Don't have an account? <Link to="/register" className="font-medium text-primary-600 hover:text-primary-700">Create one</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
