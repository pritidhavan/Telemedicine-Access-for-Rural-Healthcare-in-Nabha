import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import useAuthStore from '../../store/authStore';
import { updateProfileAPI } from '../../services/authService';
import toast from 'react-hot-toast';

export default function Settings() {
  const { user } = useAuthStore();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    village: user?.village || '',
    password: '',
    confirmPassword: '',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (form.password && form.password !== form.confirmPassword) {
      toast.error('Passwords do not match'); return;
    }
    setSaving(true);
    try {
      const payload = { name: form.name, phone: form.phone, village: form.village };
      if (form.password) payload.password = form.password;
      await updateProfileAPI(payload);
      toast.success('Settings saved!');
    } catch { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">

        <div className="bg-gradient-to-r from-gray-700 to-gray-600 rounded-2xl p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold mb-1">Settings ⚙️</h3>
          <p className="text-gray-300">Manage your account preferences</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
          <h4 className="font-bold text-gray-800 mb-4">👤 Profile Information</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Village / Area</label>
                <input value={form.village} onChange={e => setForm({ ...form, village: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h4 className="font-bold text-gray-800 mb-4">🔒 Change Password</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
              <input type="password" value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="Leave blank to keep current"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <input type="password" value={form.confirmPassword}
                onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Repeat new password"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-500" />
            </div>
          </div>
        </div>

        <button onClick={handleSave} disabled={saving}
          className="w-full bg-gray-700 hover:bg-gray-600 disabled:bg-gray-300 text-white font-bold py-3 rounded-xl transition">
          {saving ? '⏳ Saving...' : '✅ Save Changes'}
        </button>
      </div>
    </DashboardLayout>
  );
}