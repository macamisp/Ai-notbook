import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { StickyNote, Loader2 } from 'lucide-react';

export function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { signup, isLoading } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await signup(name, email, password);
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f3f2f1]">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-[#0078d4] flex items-center justify-center shadow-lg">
                        <StickyNote className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-semibold text-[#323130] mb-2">AI Notebook</h1>
                    <p className="text-[#605e5c]">Create your account</p>
                </div>

                <div className="page-container rounded-lg p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-[#323130] mb-2">
                                Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full search-input px-3 py-2.5 rounded text-[#323130]"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#323130] mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full search-input px-3 py-2.5 rounded text-[#323130]"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#323130] mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full search-input px-3 py-2.5 rounded text-[#323130]"
                                minLength={6}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-onenote py-3 rounded font-medium flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                'Sign Up'
                            )}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-[#605e5c]">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#0078d4] hover:underline font-medium">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
