import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { bookingAPI } from '../api/endpoints';
import ProtectedRoute from '../components/ProtectedRoute';

const STATIC_SERVICES = [
  { id: 'Pickup Service', name: 'Pickup Service' },
  { id: 'Exterior Car Wash', name: 'Exterior Car Wash' },
  { id: 'Interior Cleaning', name: 'Interior Cleaning' },
  { id: 'Foam Wash', name: 'Foam Wash' },
  { id: 'Commercial Vehicle Wash', name: 'Commercial Vehicle Wash' },
  { id: 'Car Polishing', name: 'Car Polishing' },
  { id: 'Interior Shampoo Cleaning', name: 'Interior Shampoo Cleaning' },
  { id: 'Tyre and Alloy Cleaning', name: 'Tyre and Alloy Cleaning' },
  { id: 'Underbody Wash', name: 'Underbody Wash' },
  { id: 'Shampoo Wash', name: 'Shampoo Wash (Two Wheeler)' },
  { id: 'Diseal Wash', name: 'Diseal Wash (Two Wheeler)' },
];

function BookServiceContent() {
  const [searchParams] = useSearchParams();
  const preSelectedService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    serviceName: preSelectedService,
    carType: '',
    bookingDate: '',
    bookingTime: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.serviceName || !formData.carType || !formData.bookingDate || !formData.bookingTime) {
      setError('All fields are required');
      return;
    }

    const selectedDate = new Date(formData.bookingDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setError('Please select a future date');
      return;
    }

    setLoading(true);
    try {
      const response = await bookingAPI.createBooking({
        service_id: 1, // default service id since we use static services now but DB still requires one
        car_type: formData.carType,
        booking_date: formData.bookingDate,
        booking_time: formData.bookingTime,
        notes: `Service: ${formData.serviceName}. Email: ${formData.email || 'N/A'}. Phone: ${formData.phone || 'N/A'}. ${formData.notes || ''}`
      });

      if (response.data.success) {
        setSuccess('🎉 Booking created successfully! Redirecting to your bookings...');
        setTimeout(() => navigate('/bookings'), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-extrabold mb-2">Book Your Service</h1>
          <p className="text-blue-100 text-lg">Reserve your car wash appointment now</p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
            <h2 className="text-2xl font-bold mb-6 text-slate-900">Appointment Details</h2>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3">
                <span className="text-red-500">⚠</span>
                <p className="text-red-700 text-sm font-medium">{error}</p>
              </div>
            )}
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl flex items-start gap-3">
                <span className="text-green-500">✓</span>
                <p className="text-green-700 text-sm font-medium">{success}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Service</label>
                <select
                  name="serviceName"
                  value={formData.serviceName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold"
                >
                  <option value="">Select a service</option>
                  {STATIC_SERVICES.map((s, idx) => (
                    <option key={idx} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Vehicle Type</label>
                <select
                  name="carType"
                  value={formData.carType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold"
                >
                  <option value="">Select vehicle type</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="hatchback">Hatchback</option>
                  <option value="truck">Truck</option>
                  <option value="van">Van</option>
                  <option value="two_wheeler">Two Wheeler</option>
                  <option value="commercial">Commercial Vehicle</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold"
                    placeholder="Enter email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold"
                    placeholder="Enter phone"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
                  <input
                    type="date"
                    name="bookingDate"
                    value={formData.bookingDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Time Slot</label>
                  <select
                    name="bookingTime"
                    value={formData.bookingTime}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold"
                  >
                    <option value="">Select time</option>
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(
                      time => <option key={time} value={time}>{time}</option>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Additional Notes (optional)</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold h-24 resize-none"
                  placeholder="Any special instructions..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold rounded-2xl shadow-lg shadow-blue-500/25 disabled:opacity-60 text-sm tracking-widest uppercase transition-all"
              >
                {loading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BookServicePage() {
  return (
    <ProtectedRoute>
      <BookServiceContent />
    </ProtectedRoute>
  );
}
