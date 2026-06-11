import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { useToast } from '../components/Toast';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Tag, 
  ShieldCheck, 
  Cpu, 
  CreditCard, 
  QrCode, 
  Building, 
  CheckCircle, 
  ArrowRight,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cart, updateCartQuantity, removeFromCart, activeCoupon, applyCoupon, removeCoupon, addOrder, clearCart } = useStore();
  const { showToast } = useToast();

  const [promoCode, setPromoCode] = useState("");
  const [isRazorpayModalOpen, setIsRazorpayModalOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("upi");
  const [isPayingSimulated, setIsPayingSimulated] = useState(false);

  // Address form states
  const [fullName, setFullName] = useState("Lekhya Pampana");
  const [streetAddr, setStreetAddr] = useState("Flat 402, Lavender Meadows, Sector 3A");
  const [city, setCity] = useState("Hyderabad");
  const [stateName, setStateName] = useState("Telangana");
  const [pincode, setPincode] = useState("500081");
  const [phone, setPhone] = useState("9876543210");

  // Calculations
  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (!activeCoupon) return 0;
    if (activeCoupon.type === 'percentage') {
      return subtotal * activeCoupon.discount;
    }
    return activeCoupon.discount;
  }, [activeCoupon, subtotal]);

  const tax = useMemo(() => {
    return subtotal * 0.05; // 5% flat GST
  }, [subtotal]);

  const shipping = useMemo(() => {
    if (subtotal > 1000 || subtotal === 0) return 0; // Free above 1000
    return 40; // 40 flat
  }, [subtotal]);

  const finalTotal = useMemo(() => {
    return subtotal - discountAmount + tax + shipping;
  }, [subtotal, discountAmount, tax, shipping]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    const res = applyCoupon(promoCode);
    if (res.success) {
      showToast(res.message, 'success');
      setPromoCode("");
    } else {
      showToast(res.message, 'error');
    }
  };

  const triggerRazorpayCheckout = () => {
    if (cart.length === 0) {
      showToast("Your cart is vacant!", "error");
      return;
    }
    if (!fullName || !streetAddr || !pincode) {
      showToast("Please provide delivery drop specifications.", "error");
      return;
    }
    setIsRazorpayModalOpen(true);
  };

  const handleSimulatedPaymentSuccess = () => {
    setIsPayingSimulated(true);
    
    setTimeout(() => {
      // Create new Order details
      const orderId = `PP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      addOrder({
        id: orderId,
        date: new Date().toISOString().split('T')[0],
        items: cart.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: item.product.images[0]
        })),
        subtotal,
        tax,
        shipping,
        total: Math.round(finalTotal),
        status: 'Ordered',
        trackingNumber: `TRK${Math.floor(100000000 + Math.random() * 900000000)}`,
        shippingAddress: `${fullName}, ${streetAddr}, ${city}, ${stateName} - ${pincode}`,
        paymentMethod: selectedPaymentMethod === 'cod' ? "Cash On Delivery" : `${selectedPaymentMethod.toUpperCase()} (Razorpay SSL)`
      });

      showToast(`Aesthetic invoice ${orderId} generated successfully! ✨`, 'success');
      clearCart();
      setIsPayingSimulated(false);
      setIsRazorpayModalOpen(false);
      navigate('/dashboard?tab=orders');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      
      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Cart items list left (8 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2.5 pb-4 border-b">
              <ShoppingBag className="w-6 h-6 text-primary-dark" />
              <h1 className="font-display font-black text-2.5xl tracking-tight text-slate-800 dark:text-zinc-100">My Basket Cart ({cart.length})</h1>
            </div>

            {/* List of elements */}
            <div className="space-y-4">
              {cart.map((item) => (
                <div 
                  key={item.product.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-4 flex gap-4 sm:gap-6 items-center shadow-inner hover:shadow-md transition-shadow relative"
                >
                  <img src={item.product.images[0]} alt="" className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover" />
                  
                  <div className="flex-1 min-w-0 flex flex-col justify-between h-20 sm:h-24 py-1">
                    <div>
                      <span className="text-[9px] text-slate-400 font-display font-black uppercase tracking-wider">{item.product.subcategory}</span>
                      <h3 className="font-display font-bold text-sm text-slate-800 dark:text-zinc-100 truncate pr-6">{item.product.name}</h3>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-display font-extrabold text-[#FFF] bg-primary text-white text-xs px-2.5 py-1 rounded">₹{item.product.price}</span>
                      
                      {/* Qty count control wrapper */}
                      <div className="flex items-center border border-slate-100 dark:border-zinc-800 rounded-xl overflow-hidden p-0.5 bg-slate-50 dark:bg-zinc-950">
                        <button 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-display font-bold text-xs text-center w-8 text-slate-700 dark:text-zinc-300">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      removeFromCart(item.product.id);
                      showToast(`Removed ${item.product.name} from cart`, 'info');
                    }}
                    className="absolute top-4 right-4 p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>
              ))}
            </div>

            {/* Delivery address details card */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-display font-bold text-base text-slate-700 dark:text-zinc-200">Shipping Delivery specs</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Recipient Full Name"
                  className="bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 px-3.5 py-2.5 rounded-xl text-xs"
                />
                <input 
                  type="text" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Num"
                  className="bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 px-3.5 py-2.5 rounded-xl text-xs"
                />
              </div>
              <input 
                type="text" 
                value={streetAddr}
                onChange={(e) => setStreetAddr(e.target.value)}
                placeholder="Street Address details"
                className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 px-3.5 py-2.5 rounded-xl text-xs"
              />
              <div className="grid grid-cols-3 gap-4">
                <input 
                  type="text" 
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="bg-slate-50 dark:bg-zinc-950 border border-slate-100 px-3 py-2 rounded-xl text-xs"
                />
                <input 
                  type="text" 
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="State"
                  className="bg-slate-50 dark:bg-zinc-950 border border-slate-100 px-3 py-2 rounded-xl text-xs"
                />
                <input 
                  type="text" 
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Zip"
                  className="bg-slate-50 dark:bg-zinc-950 border border-slate-100 px-3 py-2 rounded-xl text-xs"
                />
              </div>
            </div>

          </div>

          {/* Pricing summary Right (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 shadow-sm h-fit space-y-6">
            <h3 className="font-display font-bold text-base text-slate-800 dark:text-zinc-100 tracking-tight">Billing Total</h3>

            {/* Promo application form */}
            <form onSubmit={handleApplyPromo} className="space-y-3">
              <label className="text-[9px] font-display font-black text-slate-500 uppercase tracking-widest block">Promo Coupon</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Try PASTEL15..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-9 pr-3 py-2 text-xs font-mono"
                  />
                </div>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-display text-xs font-semibold rounded-xl text-[#FFF] cursor-pointer"
                >
                  Apply
                </button>
              </div>
              
              {activeCoupon && (
                <div className="bg-purple-50 text-primary-dark p-2 text-xs rounded-xl flex items-center justify-between">
                  <span className="font-semibold">{activeCoupon.code} matches (-₹{Math.round(discountAmount)})!</span>
                  <button type="button" onClick={removeCoupon} className="text-[10px] underline cursor-pointer">Remove</button>
                </div>
              )}
            </form>

            <div className="space-y-3 border-t border-b border-slate-50 py-4 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Total Items value</span>
                <span>₹{subtotal}</span>
              </div>
              
              {activeCoupon && (
                <div className="flex justify-between text-primary-dark font-semibold">
                  <span>Coupon Deduction</span>
                  <span>-₹{Math.round(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-500">
                <span>Tax (5% GST)</span>
                <span>₹{Math.round(tax)}</span>
              </div>

              <div className="flex justify-between text-slate-500">
                <span>Shipping drop fee</span>
                <span>{shipping === 0 ? <span className="text-emerald-500 font-bold">FREE Above ₹1000</span> : `₹${shipping}`}</span>
              </div>

              <div className="flex justify-between text-slate-800 dark:text-zinc-100 font-display font-extrabold text-base border-t border-dashed pt-4">
                <span>Total payable</span>
                <span>₹{Math.round(finalTotal)}</span>
              </div>
            </div>

            <button
              onClick={triggerRazorpayCheckout}
              className="w-full bg-primary hover:bg-primary-dark text-white font-display font-bold text-xs py-3.5 rounded-2xl transition-all cursor-pointer shadow-lg shadow-purple-500/10 flex items-center justify-center gap-1.5"
            >
              Verify & Proceed with Razorpay <ArrowRight className="w-4 h-4" />
            </button>

            <span className="text-[10px] text-slate-400 block text-center"><ShieldCheck className="w-3.5 h-3.5 inline text-emerald-500" /> Fully Encrypted Razorpay Sandboxed Checkout.</span>

          </div>

        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center max-w-md mx-auto space-y-4">
          <span className="text-5xl block animate-fade">🛒</span>
          <h2 className="font-display font-black text-2xl text-slate-800">Your Basket is Currently Vacant</h2>
          <p className="text-xs text-slate-400">Time to drift through categories and fill your libraries with beautiful creations!</p>
          <button
            onClick={() => navigate('/shop')}
            className="px-6 py-3 bg-primary text-white font-display text-xs font-semibold rounded-xl hover:bg-primary-dark cursor-pointer shadow-sm transition-colors"
          >
            Settle In & Shop All
          </button>
        </div>
      )}


      {/* SIMULATED RAZORPAY GATEWAY CHECKOUT MODAL POPUP */}
      <AnimatePresence>
        {isRazorpayModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Background */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRazorpayModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Portal Card layout */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white dark:bg-zinc-900 border border-slate-200 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden z-10 font-sans"
            >
              {/* Razorpay trademark header */}
              <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-5 text-white flex items-center justify-between">
                <div>
                  <h4 className="font-display font-extrabold text-xs tracking-widest uppercase opacity-85 text-blue-200">Checkout Portal</h4>
                  <p className="font-display font-black text-lg">Razorpay Checkout</p>
                </div>
                <div className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/20 text-center">
                  <span className="text-[10px] text-indigo-200 block uppercase font-bold">Total Payable</span>
                  <span className="font-display font-extrabold text-sm">₹{Math.round(finalTotal)}</span>
                </div>
              </div>

              {/* Body info */}
              <div className="p-6 space-y-6">
                <div>
                  <label className="text-[10px] text-slate-400 block tracking-wider uppercase font-bold">Deliver details</label>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 font-semibold mt-1">To: {fullName}, {streetAddr}, {pincode}</p>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] text-slate-400 block tracking-wider uppercase font-bold">Select Payment Channel</label>
                  <div className="flex flex-col gap-2">
                    
                    {/* UPI Box */}
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentMethod("upi")}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${selectedPaymentMethod === "upi" ? 'bg-indigo-50/50 border-indigo-400 text-indigo-900 font-semibold' : 'border-slate-100 hover:bg-slate-50'}`}
                    >
                      <div className="flex items-center gap-3">
                        <QrCode className="w-5 h-5 text-indigo-600" />
                        <div className="text-left">
                          <span className="text-xs block font-bold text-slate-800">PhonePe / GPay / Custom UPI QR</span>
                          <span className="text-[10px] text-slate-400 block">Instant payments verification</span>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedPaymentMethod === "upi" ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'}`}>
                        {selectedPaymentMethod === "upi" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </button>

                    {/* Credit Card Box */}
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentMethod("card")}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${selectedPaymentMethod === "card" ? 'bg-indigo-50/50 border-indigo-400 text-indigo-900 font-semibold' : 'border-slate-100 hover:bg-slate-50'}`}
                    >
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-indigo-600" />
                        <div>
                          <span className="text-xs block font-bold text-slate-800">Credit / Debit Card details</span>
                          <span className="text-[10px] text-slate-400 block">All major Indian banks supported</span>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedPaymentMethod === "card" ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'}`}>
                        {selectedPaymentMethod === "card" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </button>

                    {/* Net Banking */}
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentMethod("netbank")}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${selectedPaymentMethod === "netbank" ? 'bg-indigo-50/50 border-indigo-400 text-indigo-900 font-semibold' : 'border-slate-100 hover:bg-slate-50'}`}
                    >
                      <div className="flex items-center gap-3">
                        <Building className="w-5 h-5 text-indigo-600" />
                        <div>
                          <span className="text-xs block font-bold text-slate-800">Net Banking</span>
                          <span className="text-[10px] text-slate-400 block">Sbi, Hdfc, Icici, Axis</span>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedPaymentMethod === "netbank" ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'}`}>
                        {selectedPaymentMethod === "netbank" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </button>

                  </div>
                </div>

                {/* Simulated payment button trigger */}
                <button
                  onClick={handleSimulatedPaymentSuccess}
                  disabled={isPayingSimulated}
                  className="w-full bg-[#1A1A1A] hover:bg-[#2A2A2A] text-white font-display font-semibold text-xs py-3.5 rounded-xl transition-all cursor-pointer shadow-lg tracking-wide flex items-center justify-center gap-2"
                >
                  {isPayingSimulated ? (
                    <>
                      <div className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Verifying Sandbox Payment...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>Execute Simulated Payment</span>
                    </>
                  )}
                </button>
              </div>

              {/* Footer info badge */}
              <div className="bg-slate-50 p-4 border-t text-[10px] text-center text-slate-400 flex items-center justify-center gap-1">
                <Info className="w-3.5 h-3.5 text-indigo-500" /> Razorpay Sandboxed environment. Real charges will not occur.
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
