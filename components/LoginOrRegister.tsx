'use client'
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { signIn, getSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { authAPI } from '@/api/login';
import { registerApi } from '@/api/register';
import { useSession } from "next-auth/react";

export default function LoginOrRegister() {

    const { data: session, status } = useSession();

    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);

    console.log("Session data:", session);
    console.log("Session status:", status);

    const handleLogIn = async () => {
        try {
            const res = await signIn("google", {
                redirect: false
            });

            if (res?.error) {
                throw new Error(res.error);
            }

            const session = await getSession();

            const email = session?.user?.email;

            if (email) {
                const response = await authAPI.login({ email })
                const role = response.data.data.role;

                if (role === "USER") {
                    router.push('/services');
                } else if (role === "ADMIN") {
                    router.push('/admin-dashboard');
                }
            }

        } catch (error) {
            console.log("[[ERROR MESSAGE INCOMING.....]]\n" + error)
        }
    };

    const handleSignUp = async () => {
        try {
            const res = await signIn("google", {
                redirect: false
            });

            if (res?.error) {
                throw new Error(res.error);
            }

            const session = await getSession();
            const email = session?.user?.email;
            const name = session?.user?.name;
            const password = session?.user?.id;


            console.log("Email from session:", email);
            console.log("Session object:", session?.user);

            if (email && name) {
                await registerApi.register({ email, name, password })
                // const loginResponse = await authAPI.login({ email });
                // const role = loginResponse.data.data.role;

                // if (role === "USER") {
                //     router.push('/services');
                // } else if (role === "ADMIN") {
                //     router.push('/admin-dashboard');
                // }
            }


        } catch (error) {
            console.log("[[ERROR MESSAGE INCOMING.....]]\n" + error)
        }
    }

    return (
        <div id="auth-container" className="max-w-md w-full my-auto mx-auto bg-[#0a0512]/50 border border-blue-900/30 rounded-2xl p-8 relative overflow-hidden blue-glow">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>

            <div className="text-center mb-8">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-blue-500/30 bg-blue-950/20 mb-4"
                >
                    <Sparkles className="w-8 h-8 text-blue-400" />
                </motion.div>
                <h2 className="font-serif text-3xl font-bold tracking-wider text-blue-200">Destiny</h2>
                <p className="text-blue-400/70 text-sm mt-1">Unlock your cosmic path through the sacblue cards</p>
            </div>

            <div className="flex border-b border-blue-950 mb-6">
                <button
                    id="tab-login"
                    type="button"
                    onClick={() => { setIsLogin(true) }}
                    className={`flex-1 pb-3 text-sm font-semibold tracking-wide transition-colors relative ${isLogin ? 'text-blue-300' : 'text-gray-500 hover:text-gray-400'
                        }`}
                >
                    LOG IN
                    {isLogin && (
                        <motion.div
                            layoutId="auth-tab-bar"
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500"
                        />
                    )}
                </button>
                <button
                    id="tab-register"
                    type="button"
                    onClick={() => { setIsLogin(false) }}
                    className={`flex-1 pb-3 text-sm font-semibold tracking-wide transition-colors relative ${!isLogin ? 'text-blue-300' : 'text-gray-500 hover:text-gray-400'
                        }`}
                >
                    SIGN UP
                    {!isLogin && (
                        <motion.div
                            layoutId="auth-tab-bar"
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500"
                        />
                    )}
                </button>
            </div>

            {isLogin ? (
                <button
                    id="btn-login-google"
                    onClick={handleLogIn}
                    className="w-full border border-blue-900/50 hover:bg-blue-950 bg-black/20 text-blue-300 font-semibold text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.77-.63-1.34-1.5-1.63-2.63z" />
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    Log in with Google
                </button>

            ) : (
                <button
                    id="btn-login-google"
                    onClick={handleSignUp}
                    className="w-full border border-blue-900/50 hover:bg-blue-950 bg-black/20 text-blue-300 font-semibold text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.77-.63-1.34-1.5-1.63-2.63z" />
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    Sign up with Google
                </button>
            )}
        </div>
    )
}