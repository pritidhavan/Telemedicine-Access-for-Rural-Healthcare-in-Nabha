import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import useAuthStore from '../../store/authStore';
import { updateProfileAPI } from '../../services/authService';
import { SPECIALIZATIONS } from '../../utils/constants';
import toast from 'react-hot-toast';

export default function DoctorProfile() {
  const { user, setUser } = useAuthStore();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name:            user?.name || '',
    phone:           user?.phone || '',
    village:         user?.village || '',
    specialization:  user?.specialization || '',
    qualification:   user?.qualification || '',
    experience:      user?.experience || '',
    consultationFee: user?.consultationFee || 0,
    bio:             user?.bio || '',
    password:        '',
    confirmPassword: '',
  });

  const handleSave = async () => {
    if (form.password && form.password !== form.confirmPassword) {
      toast.error('Passwords do not match'); return;
    }
    setSaving(true);
    try {
      const payload = {
        name: form.name, phone: form.phone, village: form.village,
        specialization: form.specialization, qualification: form.qualification,
        experience: form.experience, consultationFee: form.consultationFee,
        bio: form.bio,
      };
      if (form.password) payload.password = form.password;
      const { data } = await updateProfileAPI(payload);
      setUser(data);
      toast.success('Profile updated!');
    } catch { toast.error('Failed to update'); }
    finally { setSaving(false); }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">

        <div className="bg-gradient-to-r from-green-700 to-green-500 rounded-2xl p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold mb-1">My Profile 👨‍⚕️</h3>
          <p className="text-green-100">Keep your profile updated for patients</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-green-100 flex items-center justify-center text-4xl flex-shrink-0">
            👨‍⚕️
          </div>
          <div>
            <h4 className="text-xl font-bold text-gray-800">Dr. {user?.name}</h4>
            <p className="text-gray-500">{user?.specialization || 'Specialization not set'}</p>
            <p className="text-sm text-gray-400 mt-1">{user?.email}</p>
            <div className="flex gap-2 mt-2">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                user?.isApproved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {user?.isApproved ? '✅ Approved' : '⏳ Pending Approval'}
              </span>
              <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">
                ⭐ {user?.rating || 'New'}
              </span>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
          <h4 className="font-bold text-gray-800 mb-4">👤 Personal Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500" />
            </div>
          </div>
        </div>

        {/* Professional Info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
          <h4 className="font-bold text-gray-800 mb-4">🩺 Professional Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Specialization</label>
              <select value={form.specialization}
                onChange={e => setForm({ ...form, specialization: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500">
                <option value="">Select...</option>
                {SPECIALIZATIONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Qualification</label>
              <input value={form.qualification}
                onChange={e => setForm({ ...form, qualification: e.target.value })}
                placeholder="e.g. MBBS, MD"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Experience (years)</label>
              <input type="number" value={form.experience}
                onChange={e => setForm({ ...form, experience: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Consultation Fee (₹)</label>
              <input type="number" value={form.consultationFee}
                onChange={e => setForm({ ...form, consultationFee: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500" />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Bio</label>
            <textarea rows={3} value={form.bio}
              onChange={e => setForm({ ...form, bio: e.target.value })}
              placeholder="Tell patients about yourself..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 resize-none" />
          </div>
        </div>

        {/* Change Password */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h4 className="font-bold text-gray-800 mb-4">🔒 Change Password</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
              <input type="password" value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="Leave blank to keep current"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <input type="password" value={form.confirmPassword}
                onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Repeat new password"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500" />
            </div>
          </div>
        </div>

        <button onClick={handleSave} disabled={saving}
          className="w-full bg-green-700 hover:bg-green-600 disabled:bg-green-300 text-white font-bold py-4 rounded-xl transition mb-8">
          {saving ? '⏳ Saving...' : '✅ Save Profile'}
        </button>
      </div>
    </DashboardLayout>
  );
}