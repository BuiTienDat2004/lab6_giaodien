import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Trash2, Plus, Minus, CreditCard, Wallet, Info, Lock, Compass, Plane, ShoppingCart, User } from 'lucide-react';
import { CartItem } from '../types';

const CART_ITEMS: CartItem[] = [
  {
    id: '1',
    type: 'hotel',
    title: 'Khách sạn Marriott',
    subtitle: 'Phòng Deluxe, 2 Đêm',
    price: 7500000,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80',
    quantity: 1
  },
  {
    id: '2',
    type: 'flight',
    title: 'Chuyến bay VN123',
    subtitle: 'Hạng Phổ thông • SGN - HAN',
    price: 2350000,
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=400&q=80',
    quantity: 1
  }
];

export const Cart: React.FC = () => {
  const subtotal = CART_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const discount = 200000;
  const total = subtotal + tax - discount;

  return (
    <div className="min-h-screen pb-32">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-xl fixed top-0 w-full z-50">
        <div className="flex justify-between items-center w-full px-6 py-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-4">
            <button className="hover:opacity-80 transition-opacity">
              <ArrowLeft className="w-6 h-6 text-primary" />
            </button>
            <h1 className="text-2xl font-black text-primary tracking-tighter font-headline">Voyager</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant/60">Checkout</span>
            <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden border-2 border-white">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Items */}
          <div className="lg:col-span-7 space-y-8">
            <section>
              <div className="flex items-baseline justify-between mb-6">
                <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Giỏ hàng</h2>
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 px-3 py-1 bg-surface-container rounded-full">
                  {CART_ITEMS.length} Dịch vụ
                </span>
              </div>

              <div className="space-y-4">
                {CART_ITEMS.map((item) => (
                  <div key={item.id} className="bg-surface-container-lowest p-5 rounded-xl transition-all hover:shadow-md group">
                    <div className="flex gap-5">
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="text-lg font-bold font-headline text-on-surface">{item.title}</h3>
                            <button className="text-on-surface-variant/40 hover:text-red-500 transition-colors">
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                          <p className="text-sm text-on-surface-variant font-medium">{item.subtitle}</p>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center bg-surface-container rounded-lg p-1">
                            <button className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-md transition-colors">
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-3 font-bold text-sm">{item.quantity.toString().padStart(2, '0')}</span>
                            <button className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-md transition-colors">
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="font-bold text-primary font-headline">
                            {item.price.toLocaleString('vi-VN')}₫
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="text-xl font-bold font-headline mb-6 text-on-surface">Phương thức thanh toán</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="relative block cursor-pointer group">
                  <input type="radio" name="payment" className="peer absolute opacity-0" defaultChecked />
                  <div className="bg-surface-container-lowest p-5 rounded-xl border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                    <div className="flex items-center gap-3 mb-3">
                      <CreditCard className="text-primary w-5 h-5" />
                      <span className="font-bold">Thẻ tín dụng</span>
                    </div>
                    <div className="text-sm text-on-surface-variant">**** **** **** 4242</div>
                  </div>
                </label>
                <label className="relative block cursor-pointer group">
                  <input type="radio" name="payment" className="peer absolute opacity-0" />
                  <div className="bg-surface-container-lowest p-5 rounded-xl border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                    <div className="flex items-center gap-3 mb-3">
                      <Wallet className="text-primary w-5 h-5" />
                      <span className="font-bold">Ví điện tử</span>
                    </div>
                    <div className="text-sm text-on-surface-variant">Momo, ZaloPay, VNPay</div>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-surface-container p-8 rounded-xl space-y-8">
              <h3 className="text-xl font-bold font-headline text-on-surface">Chi tiết thanh toán</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Tạm tính</span>
                  <span className="font-bold text-on-surface">{subtotal.toLocaleString('vi-VN')}₫</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Thuế & Phí dịch vụ (10%)</span>
                  <span className="font-bold text-on-surface">{tax.toLocaleString('vi-VN')}₫</span>
                </div>
                <div className="flex justify-between text-tertiary">
                  <span>Mã giảm giá (WELCOME20)</span>
                  <span className="font-bold">-{discount.toLocaleString('vi-VN')}₫</span>
                </div>
                <div className="h-px bg-outline-variant/30 my-4" />
                <div className="flex justify-between items-end">
                  <span className="text-lg font-bold">Tổng cộng</span>
                  <span className="text-3xl font-black font-headline text-primary tracking-tight">
                    {total.toLocaleString('vi-VN')}₫
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Nhập mã giảm giá"
                    className="w-full bg-surface-container-lowest border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary/40 placeholder:text-outline-variant"
                  />
                  <button className="absolute right-2 top-1.5 bg-primary text-white px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity">
                    Áp dụng
                  </button>
                </div>
                <div className="flex items-start gap-3 p-4 bg-tertiary/10 rounded-lg">
                  <Info className="text-tertiary w-4 h-4 mt-0.5" />
                  <p className="text-xs text-tertiary leading-relaxed">
                    Giá của bạn đã bao gồm tất cả các loại thuế và phí liên quan. Hủy miễn phí trước 24h.
                  </p>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-primary-container to-primary text-white py-5 rounded-xl font-bold text-lg font-headline shadow-lg hover:shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95">
                Xác nhận và thanh toán
              </button>

              <div className="flex items-center justify-center gap-2 text-on-surface-variant/40">
                <Lock className="w-3 h-3" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Thanh toán bảo mật SSL</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Nav (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-xl z-50 rounded-t-[2.5rem] shadow-[0_-4px_20px_rgba(0,0,0,0.04)]">
        <button className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-primary transition-colors">
          <Compass className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Explore</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-primary transition-colors">
          <Plane className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Bookings</span>
        </button>
        <button className="flex flex-col items-center justify-center bg-primary/10 text-primary rounded-2xl px-5 py-2">
          <ShoppingCart className="w-6 h-6 fill-primary" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Cart</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-primary transition-colors">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
};
