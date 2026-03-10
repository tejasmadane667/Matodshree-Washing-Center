import { useContext, useEffect, useState } from 'react';
import { bookingAPI } from '../api/endpoints';
import { AuthContext } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

function MyBookingsContent() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getUserBookings();
      setBookings(response.data); // Adjusting based on standard axios response
    } catch (err) {
      setError('Failed to load bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingAPI.cancelBooking(bookingId);
        setBookings(bookings.filter(b => b.id !== bookingId));
      } catch (err) {
        alert('Failed to cancel booking');
      }
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-amber-100 text-amber-800 border border-amber-200',
      approved: 'bg-blue-100 text-blue-800 border border-blue-200',
      completed: 'bg-green-100 text-green-800 border border-green-200',
      rejected: 'bg-red-100 text-red-800 border border-red-200'
    };
    return `px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${styles[status] || 'bg-gray-100 border border-gray-200'} shadow-sm`;
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-20 pb-24">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500 via-slate-900 to-black"></div>
        <div className="absolute top-0 right-0 p-10 transform translate-x-1/2 -translate-y-1/2">
          <div className="h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"></div>
        </div>

        <div className="container relative z-10 px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <div className="inline-block px-3 py-1 mb-4 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 backdrop-blur-sm text-sm font-medium tracking-wide">
                CUSTOMER DASHBOARD
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                My Bookings
              </h1>
              <p className="text-lg text-slate-400 font-medium">
                Manage your appointments, <span className="text-white">{user?.name}</span>
              </p>
            </div>

            <div className="mt-6 md:mt-0 px-6 py-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4 hover:bg-white/10 transition">
              <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-xl shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                🚗
              </div>
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold">Total</p>
                <p className="text-xl font-bold">{bookings.length} Services</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bookings List */}
      <section className="py-12 -mt-10 relative z-20">
        <div className="container px-6 mx-auto">
          {error && (
            <div className="mb-6 mx-auto max-w-4xl p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 shadow-lg">
              <span className="text-red-500">⚠</span>
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center h-64 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-100 max-w-4xl mx-auto">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : bookings.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-16 text-center max-w-4xl mx-auto transform hover:-translate-y-1 transition-all duration-300">
              <div className="bg-blue-50 h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <span className="text-4xl">📋</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2">No Bookings Yet</h2>
              <p className="text-slate-500 mb-8 max-w-md mx-auto">You haven't booked any car wash services. Treat your car to a premium wash today!</p>
              <a href="/services" className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all hover:scale-105 inline-block">
                View Services →
              </a>
            </div>
          ) : (
            <div className="space-y-6 max-w-5xl mx-auto">
              {bookings.map((booking) => (
                <div key={booking.id} className="group relative bg-white overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-8">
                        <div className="flex items-center gap-4 mb-4">
                          <h3 className="text-2xl font-extrabold text-slate-900">{booking.service_name}</h3>
                          <span className={getStatusBadge(booking.status)}>
                            {booking.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-4">
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Vehicle</p>
                            <p className="font-semibold text-slate-800 capitalize flex items-center gap-2">
                              🚗 {booking.car_type}
                            </p>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Date</p>
                            <p className="font-semibold text-slate-800 flex items-center gap-2">
                              📅 {new Date(booking.booking_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </p>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Time Slot</p>
                            <p className="font-semibold text-slate-800 flex items-center gap-2">
                              ⏰ {booking.booking_time}
                            </p>
                          </div>
                        </div>

                        {booking.notes && booking.notes !== '' && (
                          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
                            <p className="text-xs font-bold text-blue-800/60 uppercase tracking-wider mb-1">Special Instructions</p>
                            <p className="text-sm text-slate-600">{booking.notes}</p>
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-slate-100 pt-6 lg:pt-0 lg:pl-6 h-full">
                        <p className="text-sm text-slate-500 font-semibold mb-6 uppercase tracking-wider">Booking Action</p>
                        {booking.status !== 'completed' && booking.status !== 'rejected' && booking.status !== 'approved' && (
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="w-full sm:w-auto px-6 py-2.5 bg-white border-2 border-red-100 text-red-600 font-bold rounded-xl hover:bg-red-50 hover:border-red-200 transition-colors shadow-sm text-sm"
                          >
                            × Cancel Appointment
                          </button>
                        )}
                        {booking.status === 'approved' && (
                          <p className="text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg border border-green-100 font-medium text-center">
                            Your booking is confirmed. Please arrive on time.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <ProtectedRoute requiredRole="customer">
      <MyBookingsContent />
    </ProtectedRoute>
  );
}
