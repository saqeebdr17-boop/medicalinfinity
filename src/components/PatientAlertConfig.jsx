import React, { useState, useEffect } from 'react';
import { fetchAlertConfig, saveAlertConfig } from '../services/alertConfigService';

/**
 * PatientAlertConfig Component
 * Allows doctors to configure alert thresholds for patient health monitoring
 *
 * Features:
 * - Fetch existing alert configurations
 * - Configure thresholds for heart rate, blood pressure, and oxygen level
 * - Enable/disable alerts
 * - Save configurations with validation
 * - Loading and error states
 */

const PatientAlertConfig = ({ patientId, doctorId }) => {
    const [configs, setConfigs] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    // Alert types configuration
    const alertTypes = [
        {
            key: 'heartRate',
            label: 'Heart Rate',
            unit: 'bpm',
            defaultMin: 60,
            defaultMax: 100,
            placeholder: 'Normal range: 60-100 bpm'
        },
        {
            key: 'bloodPressure',
            label: 'Blood Pressure',
            unit: 'mmHg',
            defaultMin: 90,
            defaultMax: 140,
            placeholder: 'Normal systolic: 90-140 mmHg'
        },
        {
            key: 'oxygenLevel',
            label: 'Oxygen Level',
            unit: '%',
            defaultMin: 95,
            defaultMax: 100,
            placeholder: 'Normal range: 95-100%'
        }
    ];

    // Initialize configs state
    const initializeConfigs = () => {
        const initialConfigs = {};
        alertTypes.forEach(type => {
            initialConfigs[type.key] = {
                min: '',
                max: '',
                enabled: true
            };
        });
        return initialConfigs;
    };

    // Load existing configurations
    useEffect(() => {
        const loadConfigs = async () => {
            if (!patientId) return;

            try {
                setLoading(true);
                setError(null);

                const data = await fetchAlertConfig(patientId);

                // Convert array to object keyed by alert type
                const configMap = {};
                data.forEach(config => {
                    const key = config.alert_type.replace('_', '');
                    configMap[key] = {
                        min: config.min_threshold || '',
                        max: config.max_threshold || '',
                        enabled: config.is_enabled,
                        id: config.id
                    };
                });

                // Merge with defaults
                const mergedConfigs = { ...initializeConfigs(), ...configMap };
                setConfigs(mergedConfigs);
            } catch (err) {
                console.error('Failed to load alert configs:', err);
                setError('Failed to load alert configurations');
                setConfigs(initializeConfigs());
            } finally {
                setLoading(false);
            }
        };

        loadConfigs();
    }, [patientId]);

    // Handle input changes
    const handleInputChange = (alertKey, field, value) => {
        setConfigs(prev => ({
            ...prev,
            [alertKey]: {
                ...prev[alertKey],
                [field]: value
            }
        }));
        setError(null);
        setSuccess(null);
    };

    // Validate configuration
    const validateConfig = (config) => {
        const min = parseFloat(config.min);
        const max = parseFloat(config.max);

        if (config.min && isNaN(min)) return 'Minimum threshold must be a number';
        if (config.max && isNaN(max)) return 'Maximum threshold must be a number';
        if (config.min && config.max && min >= max) {
            return 'Minimum threshold must be less than maximum threshold';
        }

        return null;
    };

    // Save all configurations
    const handleSave = async () => {
        if (!doctorId) {
            setError('Doctor ID is required');
            return;
        }

        try {
            setSaving(true);
            setError(null);
            setSuccess(null);

            // Validate all configs
            for (const [key, config] of Object.entries(configs)) {
                const validationError = validateConfig(config);
                if (validationError) {
                    setError(`${alertTypes.find(t => t.key === key).label}: ${validationError}`);
                    return;
                }
            }

            // Save each configuration
            const savePromises = alertTypes.map(async (type) => {
                const config = configs[type.key];
                if (!config.min && !config.max) return; // Skip if no thresholds set

                const data = {
                    patientId: parseInt(patientId),
                    doctorId: parseInt(doctorId),
                    alertType: type.key.replace(/([A-Z])/g, '_$1').toLowerCase(), // camelCase to snake_case
                    minThreshold: config.min ? parseFloat(config.min) : null,
                    maxThreshold: config.max ? parseFloat(config.max) : null,
                    isEnabled: config.enabled
                };

                return saveAlertConfig(data);
            });

            await Promise.all(savePromises.filter(Boolean));

            setSuccess('Alert configurations saved successfully!');
        } catch (err) {
            console.error('Failed to save configs:', err);
            setError(err.message || 'Failed to save configurations');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
                <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
                    <span className="ml-3 text-slate-300">Loading alert configurations...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Alert Threshold Configuration</h2>
                <p className="text-slate-400">
                    Configure alert thresholds for patient health monitoring. Alerts will be triggered when values exceed these limits.
                </p>
            </div>

            {error && (
                <div className="mb-4 p-3 bg-red-900/30 border border-red-600/50 rounded-lg">
                    <p className="text-red-300 text-sm">{error}</p>
                </div>
            )}

            {success && (
                <div className="mb-4 p-3 bg-green-900/30 border border-green-600/50 rounded-lg">
                    <p className="text-green-300 text-sm">{success}</p>
                </div>
            )}

            <div className="space-y-6">
                {alertTypes.map((type) => (
                    <div key={type.key} className="bg-slate-700/50 rounded-lg p-4 border border-slate-600/50">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-white">{type.label}</h3>
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={configs[type.key]?.enabled || false}
                                    onChange={(e) => handleInputChange(type.key, 'enabled', e.target.checked)}
                                    className="mr-2 h-4 w-4 text-cyan-600 bg-slate-700 border-slate-600 rounded focus:ring-cyan-500"
                                />
                                <span className="text-sm text-slate-300">Enable Alerts</span>
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Minimum Threshold ({type.unit})
                                </label>
                                <input
                                    type="number"
                                    placeholder={type.placeholder}
                                    value={configs[type.key]?.min || ''}
                                    onChange={(e) => handleInputChange(type.key, 'min', e.target.value)}
                                    disabled={!configs[type.key]?.enabled}
                                    className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Maximum Threshold ({type.unit})
                                </label>
                                <input
                                    type="number"
                                    placeholder={type.placeholder}
                                    value={configs[type.key]?.max || ''}
                                    onChange={(e) => handleInputChange(type.key, 'max', e.target.value)}
                                    disabled={!configs[type.key]?.enabled}
                                    className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex justify-end">
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                >
                    {saving ? (
                        <div className="flex items-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Saving...
                        </div>
                    ) : (
                        'Save Configuration'
                    )}
                </button>
            </div>
        </div>
    );
};

export default PatientAlertConfig;