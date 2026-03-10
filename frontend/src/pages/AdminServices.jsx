import { useEffect, useState } from 'react';
import { serviceAPI } from '../api/endpoints';
import ProtectedRoute from '../components/ProtectedRoute';

function AdminServicesContent() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    serviceName: '',
    description: ''
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await serviceAPI.getAllServices();
      setServices(response.data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      service_name: formData.serviceName,
      description: formData.description,
      price: 0, // Default price as it's been removed
      duration: 60 // Default duration (integer in minutes) to match database schema
    };

    try {
      if (editingId) {
        await serviceAPI.updateService(editingId, payload);
        alert('Service updated successfully');
      } else {
        await serviceAPI.createService(payload);
        alert('Service created successfully');
      }
      setFormData({ serviceName: '', description: '' });
      setShowForm(false);
      setEditingId(null);
      await fetchServices();
    } catch (error) {
      alert('Error saving service');
    }
  };

  const handleEdit = (service) => {
    setFormData({
      serviceName: service.service_name,
      description: service.description
    });
    setEditingId(service.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await serviceAPI.deleteService(id);
        alert('Service deleted successfully');
        await fetchServices();
      } catch (error) {
        alert('Error deleting service');
      }
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <section className="relative overflow-hidden bg-slate-900 text-white py-16 pb-24">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-500 via-slate-900 to-black"></div>
        <div className="container relative z-10 px-6 mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <div className="inline-block px-3 py-1 mb-3 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 font-medium text-xs tracking-wide">
              SERVICES MANAGEMENT
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
              Manage Services
            </h1>
          </div>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({ serviceName: '', description: '' });
            }}
            className="mt-6 md:mt-0 flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-teal-500/30 transition-all hover:scale-105"
          >
            {showForm ? '× Cancel Creation' : '+ Add New Service'}
          </button>
        </div>
      </section>

      <div className="container px-6 mx-auto -mt-10 relative z-20">
        {showForm && (
          <section className="mb-10">
            <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-indigo-500/10 border border-slate-100 max-w-2xl mx-auto">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
                <span className="text-3xl">✨</span> {editingId ? 'Edit Existing Service' : 'Create New Service'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Service Name</label>
                  <input
                    type="text"
                    name="serviceName"
                    value={formData.serviceName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-900 font-semibold rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="e.g., Premium Wash"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-700 font-medium rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 h-28 resize-none"
                    placeholder="Detail the inclusions..."
                    required
                  ></textarea>
                </div>



                <div className="pt-2">
                  <button type="submit" className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl shadow-lg transition-all hover:shadow-xl flex justify-center items-center gap-2">
                    {editingId ? 'Update Service Details →' : 'Publish Service →'}
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-100">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
          </div>
        ) : services.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-16 text-center transform hover:-translate-y-1 transition-all duration-300">
            <div className="text-6xl mb-4">🛁</div>
            <h2 className="text-2xl font-black text-slate-800 mb-2">No Services Configured</h2>
            <p className="text-slate-500 font-medium max-w-sm mx-auto">Click "Add New Service" above to start populating your service menu.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="group relative bg-white overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col transform hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-3xl -mr-10 -mt-10 transition-colors group-hover:bg-teal-100"></div>

                <div className="p-8 flex-1 relative z-10 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-extrabold text-slate-900 leading-tight pr-4">{service.service_name}</h3>
                  </div>
                  <p className="text-slate-500 text-sm font-medium mb-6 flex-1 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="border-t border-slate-100 pt-6 mt-auto">
                    <div className="flex justify-between items-end mb-6">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Service Actions</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => handleEdit(service)}
                        className="py-3 px-4 bg-slate-100 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-200 transition-colors text-center"
                      >
                        Edit Details
                      </button>
                      <button
                        onClick={() => handleDelete(service.id)}
                        className="py-3 px-4 border-2 border-red-50 text-red-600 font-bold text-sm rounded-xl hover:bg-red-50 transition-colors text-center"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminServices() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminServicesContent />
    </ProtectedRoute>
  );
}
