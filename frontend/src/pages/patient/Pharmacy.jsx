import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import toast from 'react-hot-toast';

const medicines = [
  { id: 1,  name: 'Paracetamol 500mg',    category: 'Pain Relief',    price: 12,  unit: 'Strip of 10', stock: 'In Stock',  icon: '💊', description: 'Fever & pain relief' },
  { id: 2,  name: 'ORS Sachets',          category: 'Hydration',      price: 35,  unit: 'Box of 20',   stock: 'In Stock',  icon: '🧂', description: 'Oral rehydration salts' },
  { id: 3,  name: 'Iron + Folic Acid',    category: 'Supplements',    price: 28,  unit: '30 Tablets',  stock: 'In Stock',  icon: '💉', description: 'Anaemia prevention' },
  { id: 4,  name: 'Amoxicillin 500mg',    category: 'Antibiotic',     price: 85,  unit: 'Strip of 10', stock: 'In Stock',  icon: '💊', description: 'Bacterial infections' },
  { id: 5,  name: 'Metformin 500mg',      category: 'Diabetes',       price: 22,  unit: 'Strip of 10', stock: 'Low Stock', icon: '💊', description: 'Blood sugar control' },
  { id: 6,  name: 'Amlodipine 5mg',       category: 'Cardiology',     price: 45,  unit: 'Strip of 10', stock: 'In Stock',  icon: '💊', description: 'Blood pressure control' },
  { id: 7,  name: 'Cetirizine 10mg',      category: 'Allergy',        price: 18,  unit: 'Strip of 10', stock: 'In Stock',  icon: '💊', description: 'Allergy & cold relief' },
  { id: 8,  name: 'Antacid Suspension',   category: 'Gastro',         price: 55,  unit: '200ml Bottle', stock: 'In Stock', icon: '🧴', description: 'Acidity & heartburn' },
  { id: 9,  name: 'Vitamin D3 60K',       category: 'Supplements',    price: 120, unit: '4 Capsules',  stock: 'In Stock',  icon: '🌟', description: 'Vitamin D deficiency' },
  { id: 10, name: 'Antiseptic Cream',     category: 'First Aid',      price: 45,  unit: '20g Tube',    stock: 'In Stock',  icon: '🧴', description: 'Wound care & healing' },
  { id: 11, name: 'Digital Thermometer',  category: 'Devices',        price: 150, unit: '1 Piece',     stock: 'In Stock',  icon: '🌡️', description: 'Accurate temperature reading' },
  { id: 12, name: 'Blood Glucose Strips', category: 'Devices',        price: 280, unit: 'Box of 25',   stock: 'Low Stock', icon: '🩸', description: 'Blood sugar monitoring' },
];

const categories = ['All', 'Pain Relief', 'Antibiotic', 'Diabetes', 'Cardiology', 'Supplements', 'Allergy', 'Gastro', 'First Aid', 'Devices', 'Hydration'];

export default function Pharmacy() {
  const [cart, setCart]           = useState([]);
  const [search, setSearch]       = useState('');
  const [category, setCategory]   = useState('All');
  const [showCart, setShowCart]   = useState(false);
  const [showOrder, setShowOrder] = useState(false);
  const [address, setAddress]     = useState('');

  const filtered = medicines.filter(m => {
    const matchSearch   = m.name.toLowerCase().includes(search.toLowerCase()) ||
                          m.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'All' || m.category === category;
    return matchSearch && matchCategory;
  });

  const addToCart = (med) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === med.id);
      if (exists) return prev.map(i => i.id === med.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...med, qty: 1 }];
    });
    toast.success(`${med.name} added to cart`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const total    = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const handleOrder = () => {
    if (!address) { toast.error('Please enter delivery address'); return; }
    toast.success('🎉 Order placed! Free delivery in 48 hours.');
    setCart([]);
    setShowOrder(false);
    setShowCart(false);
    setAddress('');
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-green-800 to-green-600 rounded-2xl p-6 mb-6 text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-1">Pharmacy 💊</h3>
            <p className="text-green-100 text-sm">Free delivery to Nabha & surrounding villages within 48 hours</p>
          </div>
          <button
            onClick={() => setShowCart(!showCart)}
            className="relative bg-white text-green-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-green-50 transition flex items-center gap-2">
            🛒 Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex gap-6">

          {/* Left — Products */}
          <div className="flex-1 min-w-0">

            {/* Search */}
            <div className="relative mb-4">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search medicines, supplements..."
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 bg-white"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 mb-5 overflow-x-auto pb-2">
              {categories.map(c => (
                <button key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border-2 transition flex-shrink-0 ${
                    category === c
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 text-gray-500 hover:border-gray-300 bg-white'
                  }`}>
                  {c}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <div className="text-4xl mb-2">🔍</div>
                <p className="text-gray-500 font-semibold">No medicines found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map(med => (
                  <div key={med.id}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl">
                        {med.icon}
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${
                        med.stock === 'In Stock'
                          ? 'bg-green-50 text-green-700'
                          : 'bg-yellow-50 text-yellow-700'
                      }`}>
                        {med.stock}
                      </span>
                    </div>

                    <h4 className="font-bold text-gray-800 text-sm mb-1">{med.name}</h4>
                    <p className="text-xs text-gray-400 mb-1">{med.description}</p>
                    <p className="text-xs text-gray-400 mb-3">{med.unit}</p>

                    <div className="flex items-center justify-between mt-auto">
                      <div>
                        <span className="text-xl font-bold text-gray-800">₹{med.price}</span>
                        <span className="text-xs text-gray-400 ml-1">/{med.unit.split(' ')[0].toLowerCase()}</span>
                      </div>
                      <button
                        onClick={() => addToCart(med)}
                        className="bg-green-700 hover:bg-green-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition">
                        + Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right — Cart */}
          {showCart && (
            <div className="w-80 flex-shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm sticky top-24">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h4 className="font-bold text-gray-800">🛒 Your Cart</h4>
                  <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-gray-600 text-lg">✕</button>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-2">🛒</div>
                    <p className="text-gray-400 text-sm">Cart is empty</p>
                  </div>
                ) : (
                  <>
                    <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
                      {cart.map(item => (
                        <div key={item.id} className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-green-50 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                            {item.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-gray-800 truncate">{item.name}</p>
                            <p className="text-xs text-gray-400">₹{item.price}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button onClick={() => updateQty(item.id, item.qty - 1)}
                              className="w-6 h-6 rounded-lg bg-gray-100 text-gray-600 text-xs font-bold hover:bg-gray-200">−</button>
                            <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, item.qty + 1)}
                              className="w-6 h-6 rounded-lg bg-gray-100 text-gray-600 text-xs font-bold hover:bg-gray-200">+</button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 border-t border-gray-100">
                      <div className="flex justify-between text-sm font-bold text-gray-800 mb-1">
                        <span>Subtotal</span>
                        <span>₹{total}</span>
                      </div>
                      <div className="flex justify-between text-xs text-green-600 font-semibold mb-4">
                        <span>Delivery</span>
                        <span>FREE</span>
                      </div>

                      {!showOrder ? (
                        <button onClick={() => setShowOrder(true)}
                          className="w-full bg-green-700 hover:bg-green-600 text-white font-bold py-3 rounded-xl text-sm transition">
                          Proceed to Order →
                        </button>
                      ) : (
                        <div className="space-y-3">
                          <textarea
                            rows={2}
                            value={address}
                            onChange={e => setAddress(e.target.value)}
                            placeholder="Delivery address, Village, Nabha..."
                            className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-xs focus:outline-none focus:border-green-500 resize-none"
                          />
                          <button onClick={handleOrder}
                            className="w-full bg-green-700 hover:bg-green-600 text-white font-bold py-3 rounded-xl text-sm transition">
                            ✅ Place Order — ₹{total}
                          </button>
                          <button onClick={() => setShowOrder(false)}
                            className="w-full text-gray-500 text-xs hover:text-gray-700">
                            ← Back
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}