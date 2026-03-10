import { useEffect, useState } from 'react';
import { adminAPI } from '../api/endpoints';
import ProtectedRoute from '../components/ProtectedRoute';

function AdminBookingsContent() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchBookings();
  }, [filter]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await adminAPI.getAllBookings(params);
      setBookings(response.data || []);
    } catch (err) {
      setError('Failed to load bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    if (!newStatus) return;
    try {
      await adminAPI.updateBookingStatus(bookingId, { status: newStatus });
      await fetchBookings();
    } catch (err) {
      alert('Failed to update booking status');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-amber-100 text-amber-800 border-amber-200',
      approved: 'bg-blue-100 text-blue-800 border-blue-200',
      completed: 'bg-green-100 text-green-800 border-green-200',
      rejected: 'bg-red-100 text-red-800 border-red-200'
    };
    return `px-3 py-1 border rounded-full text-xs font-bold uppercase tracking-wider ${styles[status] || 'bg-gray-100 border-gray-200'} shadow-sm text-center block w-max`;
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <section className="relative overflow-hidden bg-slate-900 text-white py-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500 via-slate-900 to-black"></div>
        <div className="container relative z-10 px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <div className="inline-block px-3 py-1 mb-3 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium text-xs tracking-wide">
                BOOKINGS MANAGEMENT
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                All Bookings
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 mx-auto container -mt-8 relative z-20">
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 mb-8 flex items-center gap-3 overflow-x-auto">
          {['all', 'pending', 'approved', 'completed', 'rejected'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all ${filter === status ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
          {error && <div className="m-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-sm font-medium">{error}</div>}

          {loading ? (
            <div className="p-20 text-center flex flex-col items-center">
              <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
              <p className="text-slate-500 font-medium">Loading bookings...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-20 text-center">
              <span className="text-5xl block mb-4">📋</span>
              <p className="text-xl font-bold text-slate-800 mb-2">No Bookings Found</p>
              <p className="text-slate-500">There are no bookings matching the current filter.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Service</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date & Time</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-indigo-50/30 transition-colors">
                      <td className="px-6 py-5">
                        <p className="font-extrabold text-slate-800">{booking.user_name}</p>
                        <p className="text-xs text-slate-500 font-medium">{booking.user_email}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Vehicle: <span className="uppercase text-slate-600 font-bold">{booking.car_type}</span></p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="font-bold text-indigo-900">{booking.service_name}</p>
                        <p className="text-xs text-slate-500 max-w-[200px] truncate" title={booking.notes}>{booking.notes || 'No notes'}</p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="font-semibold text-slate-700">{new Date(booking.booking_date).toLocaleDateString()}</p>
                        <p className="text-xs text-slate-500 font-bold">{booking.booking_time}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className={getStatusBadge(booking.status)} dangerouslySetInnerHTML={{ __html: booking.status }}></span>
                      </td>
                      <td className="px-6 py-5">
                        <select
                          onChange={(e) => handleStatusUpdate(booking.id, e.target.value)}
                          className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2 outline-none shadow-sm cursor-pointer hover:bg-white"
                          value={booking.status}
                        >
                          <option value="pending" disabled={booking.status === 'pending'}>Pending</option>
                          <option value="approved" disabled={booking.status === 'approved'}>Approve</option>
                          <option value="completed" disabled={booking.status === 'completed'}>Complete</option>
                          <option value="rejected" disabled={booking.status === 'rejected'}>Reject</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function AdminBookings() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminBookingsContent />
    </ProtectedRoute>
  );
}
