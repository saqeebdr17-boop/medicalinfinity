import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PatientAlertConfig from '../components/PatientAlertConfig';

/**
 * PatientSettings Page
 * Displays patient information and alert configuration settings
 * Accessible by doctors to manage patient monitoring thresholds
 */

const PatientSettings = () => {
    const { patientId } = useParams();

    // In a real app, you'd get the current doctor ID from authentication context
    // For demo purposes, we'll use a hardcoded doctor ID
    const doctorId = 1; // This would come from auth context

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <Navbar />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white">Patient Settings</h1>
                    <p className="text-slate-400 mt-2">
                        Configure alert thresholds and monitoring settings for Patient #{patientId}
                    </p>
                </div>

                {/* Patient Info Card (Mock) */}
                <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 mb-8">
                    <h2 className="text-xl font-semibold text-white mb-4">Patient Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-slate-400 text-sm">Patient ID</p>
                            <p className="text-white font-medium">{patientId}</p>
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Name</p>
                            <p className="text-white font-medium">John Doe</p>
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Age</p>
                            <p className="text-white font-medium">45 years</p>
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Condition</p>
                            <p className="text-white font-medium">Cardiovascular monitoring</p>
                        </div>
                    </div>
                </div>

                {/* Alert Configuration */}
                <PatientAlertConfig patientId={patientId} doctorId={doctorId} />

                {/* Additional Settings (Future) */}
                <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 mt-8">
                    <h2 className="text-xl font-semibold text-white mb-4">Additional Settings</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                            <div>
                                <p className="text-white font-medium">Email Notifications</p>
                                <p className="text-slate-400 text-sm">Send alerts via email</p>
                            </div>
                            <input
                                type="checkbox"
                                defaultChecked
                                className="h-4 w-4 text-cyan-600 bg-slate-700 border-slate-600 rounded focus:ring-cyan-500"
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                            <div>
                                <p className="text-white font-medium">SMS Notifications</p>
                                <p className="text-slate-400 text-sm">Send critical alerts via SMS</p>
                            </div>
                            <input
                                type="checkbox"
                                className="h-4 w-4 text-cyan-600 bg-slate-700 border-slate-600 rounded focus:ring-cyan-500"
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                            <div>
                                <p className="text-white font-medium">Dashboard Alerts</p>
                                <p className="text-slate-400 text-sm">Show alerts in dashboard</p>
                            </div>
                            <input
                                type="checkbox"
                                defaultChecked
                                className="h-4 w-4 text-cyan-600 bg-slate-700 border-slate-600 rounded focus:ring-cyan-500"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientSettings;