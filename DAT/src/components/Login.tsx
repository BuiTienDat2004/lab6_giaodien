import React from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Globe } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[1200px] grid lg:grid-cols-2 bg-surface-container-lowest rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/5 min-h-[800px]"
      >
        {/* Left Side: Inspiration */}
        <section className="relative hidden lg:flex flex-col justify-end p-16 overflow-hidden bg-primary">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury resort"
              className="w-full h-full object-cover opacity-60 mix-blend-overlay scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />
          </div>
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white/90 text-sm font-bold uppercase tracking-widest">
              <Globe className="w-4 h-4" />
              <span>The Art of Escape</span>
            </div>
            <h2 className="font-headline text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
              Hành trình vạn dặm<br />khởi đầu tại đây.
            </h2>
            <p className="text-white/80 text-lg max-w-md font-medium">
              Khám phá những điểm đến độc bản và trải nghiệm dịch vụ đẳng cấp thế giới cùng Voyager.
            </p>
          </div>
        </section>

        {/* Right Side: Form */}
        <section className="flex flex-col justify-center p-8 md:p-16 lg:p-24 bg-surface-container-low/30">
          <div className="max-w-md w-full mx-auto space-y-10">
            {/* Brand */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Globe className="text-white w-6 h-6" />
              </div>
              <span className="font-headline text-2xl font-black text-primary tracking-tighter">Voyager</span>
            </div>

            {/* Header */}
            <div className="space-y-2">
              <h1 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">Chào mừng trở lại!</h1>
              <p className="text-on-surface-variant font-medium">Đăng nhập để tiếp tục hành trình của bạn.</p>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
              <div className="space-y-4">
                <div className="group">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2 ml-1">Địa chỉ Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      className="w-full px-5 py-4 bg-surface-container border-none rounded-2xl focus:ring-2 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all placeholder:text-slate-400 text-on-surface font-medium"
                      placeholder="name@example.com"
                      required
                    />
                    <Mail className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                  </div>
                </div>
                <div className="group">
                  <div className="flex justify-between items-center mb-2 px-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Mật khẩu</label>
                    <a href="#" className="text-xs font-bold text-primary hover:opacity-70 transition-opacity uppercase tracking-widest">Quên mật khẩu?</a>
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      className="w-full px-5 py-4 bg-surface-container border-none rounded-2xl focus:ring-2 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all placeholder:text-slate-400 text-on-surface font-medium"
                      placeholder="••••••••"
                      required
                    />
                    <Lock className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-br from-primary-container to-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>Đăng nhập ngay</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex items-center gap-4">
              <div className="flex-grow h-px bg-outline-variant/30" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">Hoặc tiếp tục với</span>
              <div className="flex-grow h-px bg-outline-variant/30" />
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-lowest border border-outline-variant/10 rounded-xl hover:bg-surface-container-high transition-colors group">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" referrerPolicy="no-referrer" />
                <span className="text-sm font-bold text-on-surface">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-lowest border border-outline-variant/10 rounded-xl hover:bg-surface-container-high transition-colors group">
                <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" className="w-5 h-5" referrerPolicy="no-referrer" />
                <span className="text-sm font-bold text-on-surface">Facebook</span>
              </button>
            </div>

            {/* Footer Link */}
            <p className="text-center text-sm font-medium text-on-surface-variant">
              Bạn chưa có tài khoản?
              <a href="#" className="text-primary font-bold hover:underline underline-offset-4 ml-1">Đăng ký tài khoản mới</a>
            </p>
          </div>
        </section>
      </motion.div>
    </div>
  );
};
