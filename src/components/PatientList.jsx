import React, { useState } from 'react';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

export default function PatientList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [patients] = useState([
    { id: 'P001', name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', category: 'General', status: 'Active' },
    { id: 'P002', name: 'Jane Smith', email: 'jane@example.com', phone: '234-567-8901', category: 'Emergency', status: 'Active' },
    { id: 'P003', name: 'Mike Johnson', email: 'mike@example.com', phone: '345-678-9012', category: 'Pediatric', status: 'Inactive' },
    { id: 'P004', name: 'Sarah Williams', email: 'sarah@example.com', phone: '456-789-0123', category: 'Chronic', status: 'Active' },
    { id: 'P005', name: 'Robert Brown', email: 'robert@example.com', phone: '567-890-1234', category: 'General', status: 'Active' },
    { id: 'P006', name: 'Emily Davis', email: 'emily@example.com', phone: '678-901-2345', category: 'Elderly', status: 'Active' },
    { id: 'P007', name: 'David Wilson', email: 'david@example.com', phone: '789-012-3456', category: 'General', status: 'Inactive' },
    { id: 'P008', name: 'Lisa Anderson', email: 'lisa@example.com', phone: '890-123-4567', category: 'Emergency', status: 'Active' }
  ]);

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    navigate('/');
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPatients = filteredPatients.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="w-full min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <Navbar onLogout={handleLogout} />

      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Patient Management</h1>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">View and manage patient information</p>
        </div>

        {/* Search Section */}
        <div className="mb-6 bg-slate-800 rounded-lg border border-slate-700 p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by name, email, or patient ID..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-3 sm:py-4 bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition"
                aria-label="Search patients"
              />
            </div>
            <button 
              className="w-full md:w-auto px-6 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg hover:from-cyan-600 hover:to-cyan-700 transition font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-500"
              aria-label="Search for patients"
            >
              Search
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-700 text-white border-b border-slate-600">
                <tr>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold">Patient ID</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold hidden sm:table-cell">Name</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold hidden md:table-cell">Email</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold hidden lg:table-cell">Phone</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold">Category</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold">Status</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-600">
                {paginatedPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-700/50 transition focus-within:bg-slate-700/50">
                    <td className="px-3 sm:px-6 py-4 text-xs sm:text-sm font-semibold text-white">{patient.id}</td>
                    <td className="px-3 sm:px-6 py-4 text-xs sm:text-sm text-slate-200 hidden sm:table-cell">{patient.name}</td>
                    <td className="px-3 sm:px-6 py-4 text-xs sm:text-sm text-slate-400 hidden md:table-cell">{patient.email}</td>
                    <td className="px-3 sm:px-6 py-4 text-xs sm:text-sm text-slate-400 hidden lg:table-cell">{patient.phone}</td>
                    <td className="px-3 sm:px-6 py-4 text-xs sm:text-sm">
                      <span className="px-3 py-1 bg-cyan-900/50 text-cyan-300 rounded-full text-xs font-medium border border-cyan-600/30 capitalize inline-block">
                        {patient.category}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-4 text-xs sm:text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${patient.status === 'Active'
                          ? 'bg-green-900/50 text-green-300 border border-green-600/30'
                          : 'bg-slate-700 text-slate-300 border border-slate-600'
                        }`}>
                        {patient.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2 flex">
                      <button
                        onClick={() => setSelectedPatient(patient)}
                        className="px-3 py-1 bg-cyan-900/30 text-cyan-400 rounded hover:bg-cyan-900/50 transition text-xs font-medium border border-cyan-600/30 hover:border-cyan-600/50"
                      >
                        View
                      </button>
                      <button
                        onClick={() => setSelectedPatient(patient)}
                        className="px-3 py-1 bg-green-900/30 text-green-400 rounded hover:bg-green-900/50 transition text-xs font-medium border border-green-600/30 hover:border-green-600/50"
                      >
                        Edit
                      </button>
                      <button className="px-3 py-1 bg-red-900/30 text-red-400 rounded hover:bg-red-900/50 transition text-xs font-medium border border-red-600/30 hover:border-red-600/50">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="bg-slate-700/50 px-6 py-4 flex items-center justify-between border-t border-slate-600">
            <p className="text-sm text-slate-300">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredPatients.length)} of {filteredPatients.length} patients
            </p>
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 transition disabled:opacity-50 text-sm font-medium border border-slate-600"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-sm font-medium text-slate-300">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 transition disabled:opacity-50 text-sm font-medium border border-slate-600"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700">
            <div className="sticky top-0 bg-slate-700 text-white p-6 flex items-center justify-between border-b border-slate-600">
              <h2 className="text-2xl font-bold">Patient Details</h2>
              <button
                onClick={() => setSelectedPatient(null)}
                className="text-slate-300 hover:text-white transition"
              >
                ✕
              </button>
            </div>

            <EditPatientForm patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
          </div>
        </div>
      )}
    </div>
  );
}

function EditPatientForm({ patient, onClose }) {
  const [formData, setFormData] = useState({
    id: patient.id,
    name: patient.name,
    email: patient.email,
    phone: patient.phone,
    category: patient.category,
    notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Patient updated successfully!');
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Patient ID</label>
          <input
            type="text"
            value={formData.id}
            readOnly
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">Patient Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleInputChange}
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition"
          required
        >
          <option value="General">General</option>
          <option value="Emergency">Emergency</option>
          <option value="Pediatric">Pediatric</option>
          <option value="Elderly">Elderly Care</option>
          <option value="Chronic">Chronic Disease</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">Medical Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          rows="4"
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition"
          placeholder="Add any relevant medical notes..."
        />
      </div>

      <div className="flex space-x-3 pt-4 border-t border-slate-600">
        <button
          type="submit"
          className="flex-1 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg hover:from-cyan-600 hover:to-cyan-700 transition font-medium"
        >
          Save Changes
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition font-medium border border-slate-600"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
