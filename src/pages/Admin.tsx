import React, { useState } from 'react';
import { useStore } from '../store';
import { productsData } from '../data/products';
import { useToast } from '../components/Toast';
import { 
  BarChart, 
  ShoppingBag, 
  Users, 
  Star, 
  Plus, 
  Trash2, 
  TrendingUp, 
  Tag, 
  Coins, 
  CheckCircle2, 
  Truck, 
  Clock, 
  Wrench,
  XSquare,
  PackageCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Admin: React.FC = () => {
  const { orders, updateOrderStatus, coupons, addRecentlyViewed } = useStore();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<string>("analytics");

  // Local products state for simulating admin edits
  const [adminProductsList, setAdminProductsList] = useState(productsData);

  // States for adding a product
  const [newProdName, setNewProdName] = useState("");
  const [newProdPrice, setNewProdPrice] = useState(499);
  const [newProdCategory, setNewProdCategory] = useState("Stationery");
  const [newProdStock, setNewProdStock] = useState(25);

  const handleUpdateStock = (id: string, diff: number) => {
    setAdminProductsList(prev => 
      prev.map(p => {
        if (p.id === id) {
          const nextStock = Math.max(0, p.stock + diff);
          return { ...p, stock: nextStock };
        }
        return p;
      })
    );
    showToast("Updated inventory stock level!", "info");
  };

  const handleDeleteProduct = (id: string) => {
    setAdminProductsList(prev => prev.filter(p => p.id !== id));
    showToast("Product deleted from staff database view", "error");
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName) return;

    const newProd = {
      id: `prod-add-${Date.now()}`,
      name: newProdName,
      price: newProdPrice,
      rating: 5.0,
      reviewCount: 1,
      stock: newProdStock,
      images: ["https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600"],
      category: newProdCategory,
      subcategory: "New Additions",
      description: "Added directly via the staff management control board.",
      details: ["Format: Premium Collection"]
    };

    setAdminProductsList(prev => [newProd, ...prev]);
    showToast(`Created new product: ${newProdName}! 🌸`, "success");
    setNewProdName("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen space-y-8">
      
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-6">
        <div>
          <span className="text-[10px] bg-indigo-50 text-primary-dark font-display font-extrabold uppercase px-2.5 py-1 rounded">Control Centre</span>
          <h1 className="font-display font-black text-3.5xl tracking-tight text-slate-800 dark:text-zinc-100 mt-2">
            Staff Portal Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">Simulate store parameters, update inventory, and manage client order trackers.</p>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-slate-100 dark:bg-zinc-800/80 p-1 rounded-2xl gap-1">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`text-xs font-display font-semibold py-2 px-4 rounded-xl cursor-pointer transition-all ${activeTab === "analytics" ? 'bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-100 shadow-sm' : 'text-slate-500'}`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`text-xs font-display font-semibold py-2 px-4 rounded-xl cursor-pointer transition-all ${activeTab === "products" ? 'bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-100 shadow-sm' : 'text-slate-500'}`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`text-xs font-display font-semibold py-2 px-4 rounded-xl cursor-pointer transition-all ${activeTab === "orders" ? 'bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-100 shadow-sm' : 'text-slate-500'}`}
          >
            Orders Tracker ({orders.length})
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* 1. ANALYTICS BLOCK */}
        {activeTab === "analytics" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Quick stats counters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-slate-100 dark:border-zinc-800 shadow-sm flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs text-slate-400 font-sans block">Total Revenue (₹)</span>
                  <span className="font-display font-black text-2.5xl text-slate-800 dark:text-zinc-100">₹34,250</span>
                  <span className="text-[10px] text-emerald-500 font-bold block">↑ +14.2% this week</span>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-500">
                  <Coins className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-slate-100 dark:border-zinc-800 shadow-sm flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs text-slate-400 font-sans block">Total Customers</span>
                  <span className="font-display font-black text-2.5xl text-slate-800 dark:text-zinc-100">184</span>
                  <span className="text-[10px] text-emerald-500 font-bold block">↑ +8 accounts today</span>
                </div>
                <div className="p-3 rounded-2xl bg-indigo-50 text-primary-dark">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-slate-100 dark:border-zinc-800 shadow-sm flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs text-slate-400 font-sans block">Active Parcels</span>
                  <span className="font-display font-black text-2.5xl text-slate-800 dark:text-zinc-100">42</span>
                  <span className="text-[10px] text-emerald-500 font-bold block">↑ 100% fulfill guarantee</span>
                </div>
                <div className="p-3 rounded-2xl bg-amber-50 text-amber-500">
                  <ShoppingBag className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-slate-100 dark:border-zinc-800 shadow-sm flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs text-slate-400 font-sans block">Feedbacks Score</span>
                  <span className="font-display font-black text-2.5xl text-slate-800 dark:text-zinc-100">4.8★</span>
                  <span className="text-[10px] text-slate-400 block">From 312 reviews</span>
                </div>
                <div className="p-3 rounded-2xl bg-pink-50 text-secondary">
                  <Star className="w-6 h-6" />
                </div>
              </div>

            </div>

            {/* Custom SVG Revenue chart */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-zinc-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-zinc-100 flex items-center gap-1.5">
                  <TrendingUp className="w-4.5 h-4.5 text-emerald-500" /> Revenue Graph Weekly Peak Analysis
                </h3>
                <span className="text-xs bg-slate-100 dark:bg-zinc-800 px-3 py-1.5 rounded-xl font-sans text-slate-500">{new Date().getFullYear()} Curation Metrics</span>
              </div>

              {/* Outstanding Vector chart */}
              <div className="w-full h-64 relative bg-slate-50/50 dark:bg-zinc-950/20 rounded-2xl overflow-hidden flex items-end p-4 border border-slate-100 dark:border-zinc-900">
                <svg className="w-full h-full absolute inset-0 text-primary/10" preserveAspectRatio="none" viewBox="0 0 100 100">
                  {/* Fill slope background area */}
                  <path d="M 0 100 L 10 80 L 30 90 L 50 60 L 70 45 L 90 20 L 100 00 L 100 100 Z" fill="currentColor" />
                  {/* Smooth line */}
                  <path d="M 0 100 L 10 80 L 30 90 L 50 60 L 70 45 L 90 20 L 100 00" fill="none" stroke="#A78BFA" strokeWidth="2" />
                </svg>

                {/* Day columns labels */}
                <div className="w-full flex justify-between text-[10px] font-display font-bold text-slate-400 relative z-10 uppercase tracking-widest pt-52">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* 2. PRODUCTS INVENTORY TAB */}
        {activeTab === "products" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Quick add product form */}
            <form onSubmit={handleCreateProduct} className="bg-slate-50/50 dark:bg-zinc-950/20 border border-slate-100 dark:border-zinc-900 rounded-3xl p-6 flex flex-col sm:flex-row gap-4 items-end justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase text-slate-500">Creation Title</label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="E.g. Vintage Quill Pen"
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase text-slate-500">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  >
                    <option value="Books">Books</option>
                    <option value="Stationery">Stationery</option>
                    <option value="Art Supplies">Art Supplies</option>
                    <option value="Kawaii Collection">Kawaii</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase text-slate-500">Introductory Price (₹)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(parseInt(e.target.value) || 0)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-display text-xs font-semibold rounded-xl cursor-pointer shadow-sm shadow-primary/10 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Create Product
              </button>
            </form>

            {/* List products with stock adjusters */}
            <div className="space-y-3.5">
              {adminProductsList.map((p) => (
                <div 
                  key={p.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2.5xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <img src={p.images[0]} alt="" className="w-14 h-14 rounded-2xl object-cover" />
                    <div className="min-w-0">
                      <span className="text-[9px] text-slate-400 font-display font-bold uppercase tracking-wider">{p.category}</span>
                      <h3 className="font-display font-bold text-sm text-slate-800 dark:text-zinc-100 truncate">{p.name}</h3>
                      <span className="text-xs text-primary-dark font-display font-extrabold block">₹{p.price}</span>
                    </div>
                  </div>

                  {/* Stock Controls */}
                  <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-start">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-400 font-sans">Stock:</span>
                      <div className="flex items-center border rounded-xl overflow-hidden p-0.5 bg-slate-50 dark:bg-zinc-950 border-slate-100 dark:border-zinc-800">
                        <button 
                          onClick={() => handleUpdateStock(p.id, -1)}
                          className="p-1 cursor-pointer text-slate-500 hover:text-slate-700"
                        >
                          <Clock className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                        <span className="font-display font-bold w-10 text-center text-xs">{p.stock}</span>
                        <button 
                          onClick={() => handleUpdateStock(p.id, 5)}
                          className="p-1 cursor-pointer text-slate-500 hover:text-slate-700"
                        >
                          <Plus className="w-3.5 h-3.5 text-emerald-400" />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-2 bg-rose-50 text-rose-500 hover:bg-rose-100 rounded-xl transition-all cursor-pointer"
                      aria-label="Delete product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        )}

        {/* 3. ORDERS MANAGER PANEL */}
        {activeTab === "orders" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-zinc-100">Live Client Shipments Fulfillments</h3>
              <p className="text-xs text-slate-400 mt-1">Adjust delivery status parameters. Changes sync back to customer tracking dashboards instantly!</p>
            </div>

            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div 
                    key={order.id}
                    className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between border-b pb-4 flex-wrap gap-2">
                      <div>
                        <span className="text-[9px] text-slate-400 font-mono block">CLIENT SHIPMENT</span>
                        <h4 className="font-display font-bold text-sm text-slate-800 dark:text-zinc-100">ID: {order.id}</h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold">Total: ₹{order.total}</span>
                        <span className={`text-[10px] font-display font-black px-2.5 py-1 rounded ${order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>

                    {/* Quick actions status update buttons */}
                    <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                      <button
                        onClick={() => {
                          updateOrderStatus(order.id, 'Packed');
                          showToast(`OrderStatus expanded to 'Packed' for ${order.id}`, 'info');
                        }}
                        disabled={order.status === 'Delivered'}
                        className={`flex-1 py-2 px-3 border rounded-xl text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${order.status === 'Packed' ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-slate-50 hover:bg-slate-100'}`}
                      >
                        <Clock className="w-3.5 h-3.5" /> Pack parcel
                      </button>
                      <button
                        onClick={() => {
                          updateOrderStatus(order.id, 'Shipped');
                          showToast(`OrderStatus updated to 'Shipped' for ${order.id}`, 'info');
                        }}
                        disabled={order.status === 'Delivered'}
                        className={`flex-1 py-2 px-3 border rounded-xl text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${order.status === 'Shipped' ? 'bg-indigo-100 text-indigo-800 border-indigo-300' : 'bg-slate-50 hover:bg-slate-100'}`}
                      >
                        <Truck className="w-3.5 h-3.5" /> Ship package
                      </button>
                      <button
                        onClick={() => {
                          updateOrderStatus(order.id, 'Delivered');
                          showToast(`OrderStatus delivered to user ${order.id}! 🎉`, 'success');
                        }}
                        disabled={order.status === 'Delivered'}
                        className={`flex-1 py-2 px-3 border rounded-xl text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-slate-50 hover:bg-slate-100'}`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Deliver order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-100 p-12 rounded-3xl text-center">
                <span className="text-3xl">🧺</span>
                <p className="text-sm text-slate-400 mt-2 font-medium">No order files registered yet.</p>
              </div>
            )}
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
};
