'use client'

import { useState } from 'react';
import { X, Mail, Lock, User, Chrome } from "lucide-react";

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop with slight blur */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        onClick={onClose} 
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-paper border-[4px] border-black shadow-brutal p-8 z-10">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 border-2 border-transparent hover:border-black hover:bg-red-400 transition-all"
        >
          <X size={24} strokeWidth={3} />
        </button>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-display font-bold uppercase tracking-tight text-black">
            {isLogin ? "Welcome Back" : "Join the Kitchen"}
          </h2>
          <p className="text-sm font-medium text-black/60 mt-1 italic">
            {isLogin ? "Access your Fork_IIIT dashboard" : "Start your computational gastronomy journey"}
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold uppercase tracking-widest">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-black/40" size={20} />
                <input 
                  type="text" 
                  placeholder="Chef Gordon"
                  className="w-full pl-12 pr-4 py-3 border-2 border-black bg-white focus:bg-yellow-50 outline-none transition-colors font-bold"
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold uppercase tracking-widest">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-black/40" size={20} />
              <input 
                type="email" 
                placeholder="chef@iiit.ac.in"
                className="w-full pl-12 pr-4 py-3 border-2 border-black bg-white focus:bg-yellow-50 outline-none transition-colors font-bold"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold uppercase tracking-widest">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-black/40" size={20} />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3 border-2 border-black bg-white focus:bg-yellow-50 outline-none transition-colors font-bold"
              />
            </div>
          </div>

          <button className="w-full py-4 mt-2 bg-green text-white border-2 border-black font-bold shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase tracking-widest">
            {isLogin ? "Login Now" : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t-2 border-black"></span></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-paper px-3 font-bold">Or use</span></div>
        </div>

        {/* Social Login */}
        <button className="w-full py-3 bg-blue-500 border-2 border-black font-bold shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-3">
          <Chrome size={20} />
          Continue with Google
        </button>

        {/* Toggle between Login/Signup */}
        <p className="text-center mt-8 text-sm font-bold">
          {isLogin ? "New to Fork_IIIT?" : "Already have an account?"}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-green-700 underline decoration-2 underline-offset-4 hover:text-black"
          >
            {isLogin ? "Sign Up" : "Log In"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;