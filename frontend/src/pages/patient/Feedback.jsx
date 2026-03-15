import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function Feedback() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating]     = useState(0);
  const [hover, setHover]       = useState(0);
  const [comment, setComment]   = useState('');
  const [tags, setTags]         = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const TAG_OPTIONS = [
    'Very helpful', 'Clear explanation', 'On time', 'Professional',
    'Friendly', 'Thorough checkup', 'Good prescription', 'Recommend to others'
  ];

  const toggleTag = (tag) => {
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleSubmit = async () => {
    if (rating === 0) { toast.error('Please select a rating'); return; }
    setSubmitting(true);
    try {
      await api.post('/feedback', { appointmentId, rating, comment, tags });
      toast.success('Thank you for your feedback! 🙏');
      navigate('/patient/appointments');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto">

        <div className="bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-2xl p-6 mb-6 text-white text-center">
          <div className="text-4xl mb-2">⭐</div>
          <h3 className="text-2xl font-bold mb-1">Rate Your Experience</h3>
          <p className="text-yellow-100 text-sm">Your feedback helps improve healthcare in Nabha</p>
        </div>

        {/* Star Rating */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-4 text-center">
          <p className="text-sm font-semibold text-gray-600 mb-4">How was your consultation?</p>
          <div className="flex justify-center gap-3 mb-3">
            {[1, 2, 3, 4, 5].map(star => (
              <button key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                className="text-5xl transition-transform hover:scale-110">
                {star <= (hover || rating) ? '⭐' : '☆'}
              </button>
            ))}
          </div>
          {(hover || rating) > 0 && (
            <p className={`text-lg font-bold ${
              (hover || rating) >= 4 ? 'text-green-600' :
              (hover || rating) >= 3 ? 'text-yellow-600' : 'text-red-500'
            }`}>
              {ratingLabels[hover || rating]}
            </p>
          )}
        </div>

        {/* Tags */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-3">What went well? (optional)</p>
          <div className="flex flex-wrap gap-2">
            {TAG_OPTIONS.map(tag => (
              <button key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border-2 transition ${
                  tags.includes(tag)
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}>
                {tags.includes(tag) ? '✓ ' : ''}{tag}
              </button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Additional Comments (optional)
          </label>
          <textarea
            rows={4}
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Share your experience in detail..."
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-500 resize-none"
          />
        </div>

        <div className="flex gap-3 mb-8">
          <button onClick={handleSubmit} disabled={submitting}
            className="flex-1 bg-yellow-600 hover:bg-yellow-500 disabled:bg-yellow-300 text-white font-bold py-4 rounded-xl transition">
            {submitting ? '⏳ Submitting...' : '✅ Submit Feedback'}
          </button>
          <button onClick={() => navigate('/patient/appointments')}
            className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition text-sm">
            Skip
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}