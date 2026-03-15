import DashboardLayout from '../../components/layout/DashboardLayout';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

export default function ASHADashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const services = [
    { icon: '🤱', title: 'Maternal Care',    desc: 'Prenatal & postnatal support', color: 'bg-pink-50' },
    { icon: '💉', title: 'Immunisation',     desc: 'Child vaccination tracking',   color: 'bg-blue-50' },
    { icon: '🧪', title: 'TB Screening',     desc: 'Sputum test & DOTS support',   color: 'bg-yellow-50' },
    { icon: '🩺', title: 'Health Check-up',  desc: 'General wellness visits',      color: 'bg-green-50' },
    { icon: '🏕️', title: 'Health Camps',     desc: 'Organise local camps',         color: 'bg-purple-50' },
    { icon: '📋', title: 'Patient Records',  desc: 'Track village health data',    color: 'bg-orange-50' },
  ];

  return (
    <DashboardLayout>
      <div className="bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-2xl p-6 mb-8 text-white">
        <h3 className="text-2xl font-bold mb-1">Welcome, {user?.name}! 👩‍⚕️</h3>
        <p className="text-yellow-100">ASHA Worker · Nabha Rural Health Network</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Families Covered', value: '142', icon: '🏠', color: 'bg-green-50', text: 'text-green-700' },
          { label: 'Camps This Month', value: '3',   icon: '🏕️', color: 'bg-blue-50',  text: 'text-blue-700' },
          { label: 'Vaccinations',     value: '38',  icon: '💉', color: 'bg-purple-50', text: 'text-purple-700' },
          { label: 'Referrals Made',   value: '12',  icon: '📋', color: 'bg-yellow-50', text: 'text-yellow-700' },
        ].map((s, i) => (
          <div key={i} className={`${s.color} border rounded-2xl p-5`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className={`text-3xl font-bold ${s.text}`}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Services */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h3 className="font-bold text-gray-800 mb-4">🩺 My Services</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <div key={i} className={`${s.color} rounded-xl p-4 cursor-pointer hover:shadow-md transition`}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="font-semibold text-sm text-gray-800">{s.title}</p>
              <p className="text-xs text-gray-500 mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Camp */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">📅 Upcoming Health Camps</h3>
          <button onClick={() => navigate('/asha/camps')}
            className="text-yellow-600 text-sm font-semibold hover:underline">Manage Camps</button>
        </div>
        {[
          { date: '15 Mar', title: 'Diabetes & Eye Camp', location: 'Nabha Community Hall', slots: 50 },
          { date: '20 Mar', title: 'Mother & Child Health', location: 'PHC Nabha', slots: 30 },
          { date: '28 Mar', title: 'Bone & Joint Camp', location: 'Village Kakrala', slots: 40 },
        ].map((camp, i) => (
          <div key={i} className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
            <div className="w-14 h-14 bg-yellow-500 rounded-xl flex flex-col items-center justify-center text-white flex-shrink-0">
              <span className="text-lg font-bold leading-tight">{camp.date.split(' ')[0]}</span>
              <span className="text-xs">{camp.date.split(' ')[1]}</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-800">{camp.title}</p>
              <p className="text-xs text-gray-400">📍 {camp.location} · {camp.slots} slots</p>
            </div>
            <span className="text-xs bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full">Free</span>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}