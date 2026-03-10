import { useEffect, useState } from 'react';
import { adminAPI } from '../api/endpoints';
import ProtectedRoute from '../components/ProtectedRoute';

function AdminUsersContent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getAllUsers();
      setUsers(response.data || []);
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to permanently delete this user?')) {
      try {
        await adminAPI.deleteUser(userId);
        setUsers(users.filter(u => u.id !== userId));
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  const getRoleBadge = (role) => {
    const isCustomer = role === 'customer';
    return (
      <span className={`px-3 py-1 font-bold text-[10px] uppercase tracking-wider rounded-md border ${isCustomer ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-rose-50 text-rose-700 border-rose-200'
        }`}>
        {role}
      </span>
    );
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <section className="relative overflow-hidden bg-slate-900 text-white py-16 pb-24">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500 via-slate-900 to-black"></div>
        <div className="container relative z-10 px-6 mx-auto">
          <div className="inline-block px-3 py-1 mb-3 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-medium text-xs tracking-wide">
            USER MANAGEMENT
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
            Registered Users
          </h1>
        </div>
      </section>

      <section className="px-6 mx-auto container -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-indigo-900/5 border border-slate-100 overflow-hidden">
          {error && <div className="m-6 p-4 bg-red-50 text-red-700 font-medium rounded-xl border border-red-200 text-sm">{error}</div>}

          {loading ? (
            <div className="flex justify-center items-center h-64 bg-white/80 backdrop-blur-sm">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
          ) : users.length === 0 ? (
            <div className="p-20 text-center">
              <span className="text-6xl block mb-4">👥</span>
              <p className="text-2xl font-black text-slate-800 mb-2">No Users Found</p>
              <p className="text-slate-500">There are no registered accounts in the system.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-100">
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Name & Contact</th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Role</th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Join Date</th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-purple-50/30 transition-colors">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 flex-shrink-0 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 border border-purple-200 flex items-center justify-center text-purple-700 font-bold uppercase">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-extrabold text-slate-900">{user.name}</p>
                            <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                            {user.phone && <p className="text-xs text-slate-400 mt-0.5 font-medium">📞 {user.phone}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        {getRoleBadge(user.role)}
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-bold text-slate-700">{new Date(user.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="inline-flex items-center justify-center px-4 py-2 border-2 border-red-50 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-colors bg-white shadow-sm"
                        >
                          Remove
                        </button>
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

export default function AdminUsers() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminUsersContent />
    </ProtectedRoute>
  );
}
