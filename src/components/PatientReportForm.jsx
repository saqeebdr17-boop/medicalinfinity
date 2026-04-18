import React, { useState, useEffect } from 'react';
import { getReportById } from '../data/patientReportsData';

const PatientReportForm = ({ reportId = null, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'Male',
        phone: '',
        email: '',
        bloodGroup: 'O+',
        address: '',
        doctorName: '',
        hospitalName: '',
        visitDate: new Date().toISOString().split('T')[0],
        diagnosis: '',
        symptoms: [],
        testsConducted: [],
        testResults: {},
        prescription: [],
        remarks: '',
        nextVisitDate: '',
        reportStatus: 'Pending',
        fees: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(reportId ? true : false);
    const [submitting, setSubmitting] = useState(false);
    const [symptomInput, setSymptomInput] = useState('');
    const [testInput, setTestInput] = useState('');
    const [medicineForm, setMedicineForm] = useState({
        name: '',
        dosage: '',
        frequency: '',
        duration: '',
    });

    const bloodGroups = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
    const hospitals = [
        'Apollo Hospitals',
        'Max Healthcare',
        'Fortis Hospital',
        'Narayana Health',
        'Care Hospitals',
        'PGIMER',
        'AMRI Hospitals',
        'Lilavati Hospital',
        'St. Johns Medical College Hospital'
    ];

    // Load existing report if editing
    useEffect(() => {
        if (reportId) {
            const report = getReportById(reportId);
            if (report) {
                setFormData({
                    ...report,
                    visitDate: report.visitDate || new Date().toISOString().split('T')[0],
                    nextVisitDate: report.nextVisitDate || '',
                    fees: report.fees || '',
                });
                setLoading(false);
            }
        }
    }, [reportId]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = 'Patient name is required';
        if (!formData.age || formData.age < 0 || formData.age > 150) newErrors.age = 'Valid age is required';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Valid email is required';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.doctorName.trim()) newErrors.doctorName = 'Doctor name is required';
        if (!formData.hospitalName.trim()) newErrors.hospitalName = 'Hospital name is required';
        if (!formData.diagnosis.trim()) newErrors.diagnosis = 'Diagnosis is required';
        if (formData.symptoms.length === 0) newErrors.symptoms = 'At least one symptom is required';
        if (!formData.remarks.trim()) newErrors.remarks = 'Remarks are required';
        if (!formData.visitDate) newErrors.visitDate = 'Visit date is required';
        if (!formData.nextVisitDate) newErrors.nextVisitDate = 'Next visit date is required';
        if (!formData.fees || formData.fees < 0) newErrors.fees = 'Valid fees amount is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const addSymptom = () => {
        if (symptomInput.trim() && !formData.symptoms.includes(symptomInput.trim())) {
            setFormData(prev => ({
                ...prev,
                symptoms: [...prev.symptoms, symptomInput.trim()],
            }));
            setSymptomInput('');
        }
    };

    const removeSymptom = (index) => {
        setFormData(prev => ({
            ...prev,
            symptoms: prev.symptoms.filter((_, i) => i !== index),
        }));
    };

    const addTest = () => {
        if (testInput.trim() && !formData.testsConducted.includes(testInput.trim())) {
            setFormData(prev => ({
                ...prev,
                testsConducted: [...prev.testsConducted, testInput.trim()],
            }));
            setTestInput('');
        }
    };

    const removeTest = (index) => {
        setFormData(prev => ({
            ...prev,
            testsConducted: prev.testsConducted.filter((_, i) => i !== index),
        }));
    };

    const addMedicine = () => {
        if (medicineForm.name && medicineForm.dosage && medicineForm.frequency && medicineForm.duration) {
            setFormData(prev => ({
                ...prev,
                prescription: [...prev.prescription, { ...medicineForm }],
            }));
            setMedicineForm({
                name: '',
                dosage: '',
                frequency: '',
                duration: '',
            });
        }
    };

    const removeMedicine = (index) => {
        setFormData(prev => ({
            ...prev,
            prescription: prev.prescription.filter((_, i) => i !== index),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            setSubmitting(true);
            // Simulate API call
            setTimeout(() => {
                onSave(formData);
                setSubmitting(false);
            }, 1000);
        }
    };

    if (loading) {
        return (
            <div className="p-6">
                <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-12 bg-gray-200 rounded animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-6 w-full px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-6">
                <button
                    onClick={onCancel}
                    className="text-gray-600 hover:text-gray-800 transition"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="text-3xl font-bold text-gray-900">
                    {reportId ? 'Edit Report' : 'Create New Report'}
                </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white rounded-lg shadow-md p-6">
                {/* Patient Information Section */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2">Patient Information</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Patient Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                                placeholder="Full Name"
                            />
                            {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Age *</label>
                            <input
                                type="number"
                                name="age"
                                value={formData.age}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.age ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                                placeholder="Age"
                            />
                            {errors.age && <p className="text-red-600 text-xs mt-1">{errors.age}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            >
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Group</label>
                            <select
                                name="bloodGroup"
                                value={formData.bloodGroup}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            >
                                {bloodGroups.map(bg => (
                                    <option key={bg}>{bg}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                                placeholder="Email"
                            />
                            {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                                placeholder="+91-XXXXX-XXXXX"
                            />
                            {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Address *</label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition resize-none ${errors.address ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                                placeholder="Full Address"
                                rows="3"
                            />
                            {errors.address && <p className="text-red-600 text-xs mt-1">{errors.address}</p>}
                        </div>
                    </div>
                </div>

                {/* Doctor & Hospital Information */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800 border-b-2 border-purple-500 pb-2">Doctor & Hospital Details</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Doctor Name *</label>
                            <input
                                type="text"
                                name="doctorName"
                                value={formData.doctorName}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.doctorName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                                placeholder="Dr. Name"
                            />
                            {errors.doctorName && <p className="text-red-600 text-xs mt-1">{errors.doctorName}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Hospital Name *</label>
                            <select
                                name="hospitalName"
                                value={formData.hospitalName}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.hospitalName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2 bg-white`}
                            >
                                <option value="">Select Hospital</option>
                                {hospitals.map(h => (
                                    <option key={h}>{h}</option>
                                ))}
                            </select>
                            {errors.hospitalName && <p className="text-red-600 text-xs mt-1">{errors.hospitalName}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Visit Date *</label>
                            <input
                                type="date"
                                name="visitDate"
                                value={formData.visitDate}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.visitDate ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                            />
                            {errors.visitDate && <p className="text-red-600 text-xs mt-1">{errors.visitDate}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Next Visit Date *</label>
                            <input
                                type="date"
                                name="nextVisitDate"
                                value={formData.nextVisitDate}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.nextVisitDate ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                            />
                            {errors.nextVisitDate && <p className="text-red-600 text-xs mt-1">{errors.nextVisitDate}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Consultation Fee (₹) *</label>
                            <input
                                type="number"
                                name="fees"
                                value={formData.fees}
                                onChange={handleInputChange}
                                className={`w-full px-4 py-2 border rounded-lg outline-none transition ${errors.fees ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                                placeholder="500"
                            />
                            {errors.fees && <p className="text-red-600 text-xs mt-1">{errors.fees}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Report Status</label>
                            <select
                                name="reportStatus"
                                value={formData.reportStatus}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            >
                                <option>Pending</option>
                                <option>Completed</option>
                                <option>Critical</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Diagnosis & Symptoms */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800 border-b-2 border-orange-500 pb-2">Diagnosis & Symptoms</h2>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Diagnosis *</label>
                        <textarea
                            name="diagnosis"
                            value={formData.diagnosis}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-2 border rounded-lg outline-none transition resize-none ${errors.diagnosis ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                            placeholder="Primary Diagnosis"
                            rows="3"
                        />
                        {errors.diagnosis && <p className="text-red-600 text-xs mt-1">{errors.diagnosis}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Symptoms *</label>
                        <div className="flex gap-2 mb-2">
                            <input
                                type="text"
                                value={symptomInput}
                                onChange={(e) => setSymptomInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSymptom())}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Add symptom and press Enter"
                            />
                            <button
                                type="button"
                                onClick={addSymptom}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                            >
                                Add
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {formData.symptoms.map((symptom, idx) => (
                                <span key={idx} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                                    {symptom}
                                    <button
                                        type="button"
                                        onClick={() => removeSymptom(idx)}
                                        className="text-orange-600 hover:text-orange-900 font-bold"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                        {errors.symptoms && <p className="text-red-600 text-xs mt-1">{errors.symptoms}</p>}
                    </div>
                </div>

                {/* Tests Section */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800 border-b-2 border-cyan-500 pb-2">Laboratory Tests</h2>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Tests Conducted</label>
                        <div className="flex gap-2 mb-2">
                            <input
                                type="text"
                                value={testInput}
                                onChange={(e) => setTestInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTest())}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Add test name and press Enter"
                            />
                            <button
                                type="button"
                                onClick={addTest}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                            >
                                Add
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {formData.testsConducted.map((test, idx) => (
                                <span key={idx} className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                                    {test}
                                    <button
                                        type="button"
                                        onClick={() => removeTest(idx)}
                                        className="text-cyan-600 hover:text-cyan-900 font-bold"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Prescription Section */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800 border-b-2 border-green-500 pb-2">Prescription</h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
                        <input
                            type="text"
                            placeholder="Medicine Name"
                            value={medicineForm.name}
                            onChange={(e) => setMedicineForm(prev => ({ ...prev, name: e.target.value }))}
                            className="px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Dosage (e.g., 500mg)"
                            value={medicineForm.dosage}
                            onChange={(e) => setMedicineForm(prev => ({ ...prev, dosage: e.target.value }))}
                            className="px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Frequency"
                            value={medicineForm.frequency}
                            onChange={(e) => setMedicineForm(prev => ({ ...prev, frequency: e.target.value }))}
                            className="px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button
                            type="button"
                            onClick={addMedicine}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                        >
                            Add
                        </button>
                    </div>

                    <input
                        type="text"
                        placeholder="Duration (e.g., 30 days)"
                        value={medicineForm.duration}
                        onChange={(e) => setMedicineForm(prev => ({ ...prev, duration: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />

                    <div className="space-y-2">
                        {formData.prescription.map((med, idx) => (
                            <div key={idx} className="bg-green-50 p-4 rounded-lg flex justify-between items-center border border-green-200">
                                <div>
                                    <p className="font-semibold text-gray-900">{med.name}</p>
                                    <p className="text-sm text-gray-600">{med.dosage} - {med.frequency} for {med.duration}</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeMedicine(idx)}
                                    className="text-red-600 hover:text-red-900 font-bold text-xl"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Remarks */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2">Doctor's Remarks</h2>

                    <textarea
                        name="remarks"
                        value={formData.remarks}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-lg outline-none transition resize-none ${errors.remarks ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} focus:ring-2`}
                        placeholder="Additional remarks and instructions"
                        rows="5"
                    />
                    {errors.remarks && <p className="text-red-600 text-xs mt-1">{errors.remarks}</p>}
                </div>

                {/* Form Actions */}
                <div className="flex gap-4 justify-end pt-6 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-semibold transition"
                    >
                        {submitting ? 'Saving...' : reportId ? 'Update Report' : 'Create Report'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PatientReportForm;
