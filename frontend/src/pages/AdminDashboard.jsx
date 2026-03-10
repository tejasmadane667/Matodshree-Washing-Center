import { useContext, useEffect, useState } from 'react';
import { adminAPI } from '../api/endpoints';
import { AuthContext } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

function AdminDashboardContent() {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, bookingsRes, messagesRes] = await Promise.all([
        adminAPI.getDashboardStats(),
        adminAPI.getAllBookings().catch(() => ({ data: [] })),
        adminAPI.getContactMessages().catch(() => ({ data: [] }))
      ]);
      setStats(statsRes.data.data);
      setRecentBookings(Array.isArray(bookingsRes.data) ? bookingsRes.data.slice(0, 10) : []);
      setContactMessages(Array.isArray(messagesRes.data) ? messagesRes.data.slice(0, 10) : []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await adminAPI.markMessageRead(id);
      setContactMessages(prev => prev.map(m => m.id === id ? { ...m, is_read: true } : m));
    } catch (err) {
      console.error('Error marking message as read:', err);
    }
  };

  const handleDeleteMessage = async (id) => {
    try {
      await adminAPI.deleteMessage(id);
      setContactMessages(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  const statCards = [
    { title: 'Revenue', value: `₹${stats?.totalRevenue || 0}`, icon: '💰', gradient: 'from-green-400 to-emerald-600', shadow: 'shadow-green-500/30' },
    { title: 'Total Bookings', value: stats?.totalBookings, icon: '📅', gradient: 'from-blue-400 to-indigo-600', shadow: 'shadow-blue-500/30' },
    { title: 'Pending Bookings', value: stats?.pendingBookings, icon: '⏳', gradient: 'from-amber-400 to-orange-600', shadow: 'shadow-orange-500/30' },
    { title: 'Approved Bookings', value: stats?.approvedBookings, icon: '✨', gradient: 'from-purple-400 to-fuchsia-600', shadow: 'shadow-purple-500/30' },
    { title: 'Completed Bookings', value: stats?.completedBookings, icon: '✅', gradient: 'from-teal-400 to-cyan-600', shadow: 'shadow-teal-500/30' },
    { title: 'Total Users', value: stats?.totalUsers, icon: '👥', gradient: 'from-sky-400 to-blue-600', shadow: 'shadow-sky-500/30' },
    { title: 'Customers', value: stats?.customerCount, icon: '👤', gradient: 'from-rose-400 to-red-600', shadow: 'shadow-rose-500/30' },
    { title: 'Messages', value: `${stats?.unreadMessages || 0} / ${stats?.totalMessages || 0}`, icon: '📩', gradient: 'from-violet-400 to-purple-600', shadow: 'shadow-violet-500/30' }
  ];

  const quickActions = [
    { title: 'Manage Bookings', icon: '📋', link: '/admin/bookings', color: 'group-hover:text-blue-500' },
    { title: 'Manage Services', icon: '🧼', link: '/admin/services', color: 'group-hover:text-teal-500' },
    { title: 'Manage Users', icon: '👥', link: '/admin/users', color: 'group-hover:text-purple-500' }
  ];

  const statusColors = {
    pending: 'bg-amber-100 text-amber-800',
    approved: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-24 pb-28 shadow-inner shadow-slate-900/50">
        <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-600 via-slate-950 to-black"></div>
        <div className="absolute top-0 right-0 p-10 transform translate-x-1/2 -translate-y-1/2">
          <div className="h-96 w-96 rounded-full bg-blue-600/30 blur-3xl mix-blend-screen animate-pulse"></div>
        </div>

        <div className="container relative z-10 px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <div className="inline-block px-3 py-1 mb-4 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-sm text-sm font-medium tracking-wide">
                OVERVIEW CONSOLE
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                Admin Dashboard
              </h1>
              <p className="text-lg text-slate-400 font-medium">
                Welcome back, <span className="text-white">{user?.name}</span>
              </p>
            </div>

            <div className="mt-6 md:mt-0 px-6 py-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-indigo-600 flex items-center justify-center text-xl shadow-[0_0_15px_rgba(79,70,229,0.5)]">
                👨‍💻
              </div>
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold">Role</p>
                <p className="text-lg font-bold">System Admin</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <div className="container px-6 mx-auto -mt-10 relative z-20 mb-12">
        {loading ? (
          <div className="flex justify-center items-center h-64 bg-white rounded-3xl shadow-xl border border-slate-100">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, idx) => (
              <div
                key={idx}
                className="group relative bg-white overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100"
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br ${stat.gradient} transition-opacity duration-300 -z-10`}></div>
                <div className="h-full bg-white m-[2px] rounded-[22px] p-6 z-10 flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <p className="text-slate-500 font-medium tracking-wide text-sm">{stat.title}</p>
                    <div className={`h-10 w-10 rounded-2xl bg-gradient-to-br ${stat.gradient} ${stat.shadow} text-white flex items-center justify-center text-xl shadow-lg`}>
                      {stat.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">
                      {stat.value !== undefined ? stat.value : '-'}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Bookings Table */}
      <section className="pb-12">
        <div className="container px-6 mx-auto">
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">Recent Bookings</h2>
                <p className="text-slate-500 text-sm mt-1">Latest customer bookings</p>
              </div>
              <a href="/admin/bookings" className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline">
                View All →
              </a>
            </div>

            {recentBookings.length === 0 ? (
              <div className="p-12 text-center">
                <span className="text-4xl block mb-3">📋</span>
                <p className="text-slate-500 font-medium">No bookings yet</p>
                <p className="text-slate-400 text-sm">Bookings from customers will appear here</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Service</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Vehicle</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Time</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold text-slate-800 text-sm">{b.user_name}</p>
                            <p className="text-slate-400 text-xs">{b.user_email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700">{b.service_name || '-'}</td>
                        <td className="px-6 py-4 text-sm text-slate-700 capitalize">{b.car_type}</td>
                        <td className="px-6 py-4 text-sm text-slate-700">{new Date(b.booking_date).toLocaleDateString('en-IN')}</td>
                        <td className="px-6 py-4 text-sm text-slate-700">{b.booking_time}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${statusColors[b.status] || 'bg-gray-100 text-gray-700'}`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-500 max-w-[200px] truncate">{b.notes || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Messages */}
      <section className="pb-12">
        <div className="container px-6 mx-auto">
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">Contact Messages</h2>
                <p className="text-slate-500 text-sm mt-1">Messages from the contact form</p>
              </div>
              {contactMessages.filter(m => !m.is_read).length > 0 && (
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                  {contactMessages.filter(m => !m.is_read).length} Unread
                </span>
              )}
            </div>

            {contactMessages.length === 0 ? (
              <div className="p-12 text-center">
                <span className="text-4xl block mb-3">📬</span>
                <p className="text-slate-500 font-medium">No messages yet</p>
                <p className="text-slate-400 text-sm">Contact form submissions will appear here</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {contactMessages.map((msg) => (
                  <div key={msg.id} className={`p-6 ${!msg.is_read ? 'bg-blue-50/40' : ''} hover:bg-slate-50`}>
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-2">
                      <div className="flex-1 w-full sm:w-auto">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="font-bold text-slate-800">{msg.name}</h3>
                          {!msg.is_read && (
                            <span className="px-2 py-0.5 bg-blue-500 text-white rounded-full text-[10px] font-bold uppercase">New</span>
                          )}
                          <span className="text-xs text-slate-400">
                            {new Date(msg.created_at).toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mb-1 break-words">
                          ✉ {msg.email} {msg.phone ? `• 📞 ${msg.phone}` : ''}
                        </p>
                        <p className="text-sm text-slate-700 mt-2 break-words">{msg.message}</p>
                      </div>
                      <div className="flex gap-2 sm:ml-4 flex-shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
                        {!msg.is_read && (
                          <button
                            onClick={() => handleMarkRead(msg.id)}
                            className="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold hover:bg-blue-200 text-center"
                          >
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 bg-red-100 text-red-700 rounded-lg text-xs font-semibold hover:bg-red-200 text-center"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-8 pb-20">
        <div className="container px-6 mx-auto">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Workspace Actions</h2>
              <p className="text-slate-500">Fast-track your management capabilities.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action, idx) => (
              <a
                href={action.link}
                key={idx}
                className="group flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100 cursor-pointer transform hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-slate-50/50 group-hover:bg-transparent transition-colors z-0"></div>
                <div className="h-20 w-20 rounded-full bg-slate-100 group-hover:bg-white group-hover:shadow-lg flex items-center justify-center text-4xl mb-6 transition-all duration-300 z-10 group-hover:scale-110">
                  {action.icon}
                </div>
                <h3 className={`text-lg font-bold text-slate-700 transition-colors z-10 ${action.color}`}>
                  {action.title}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
