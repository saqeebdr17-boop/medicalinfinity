# Code Examples - User Profile System

## 📋 Complete Code Examples

### Example 1: Display User Profile in Component

```javascript
import React from 'react';
import { useUser } from '../contexts/UserContext';

export default function UserCard() {
  const { user, getInitials } = useUser();

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Avatar */}
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">
            {getInitials()}
          </span>
        </div>
      </div>

      {/* User Info */}
      <h2 className="text-xl font-bold text-center mb-4">
        {user.name}
      </h2>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Email:</span>
          <span className="font-medium">{user.email}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Phone:</span>
          <span className="font-medium">{user.phone}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Role:</span>
          <span className="font-medium capitalize">{user.role}</span>
        </div>
      </div>
    </div>
  );
}
```

---

### Example 2: Personalized Welcome Dashboard

```javascript
import React from 'react';
import { useUser } from '../contexts/UserContext';

export default function WelcomeDashboard() {
  const { user, getInitials } = useUser();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-8 text-white">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-20 h-20 rounded-full bg-white/30 flex items-center justify-center border-2 border-white">
          <span className="text-3xl font-bold text-white">
            {getInitials()}
          </span>
        </div>

        {/* Greeting */}
        <div>
          <p className="text-sm opacity-90">{getGreeting()}</p>
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-sm opacity-75">
            {user.role} • {user.email}
          </p>
        </div>
      </div>
    </div>
  );
}
```

---

### Example 3: Profile Edit Form

```javascript
import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { validateIndianPhone, formatIndianPhone } from '../utils/phoneValidation';

export default function ProfileForm() {
  const { user, updateUser, saveStatus } = useUser();
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Validate email
    if (!formData.email.includes('@')) {
      newErrors.email = 'Valid email required';
    }

    // Validate phone
    const phoneValidation = validateIndianPhone(formData.phone);
    if (!phoneValidation.isValid) {
      newErrors.phone = phoneValidation.error;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Format phone and update
    const formatted = formatIndianPhone(formData.phone);
    await updateUser({
      name: formData.name,
      email: formData.email,
      phone: formatted,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded ${
            errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
          }`}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded ${
            errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
          }`}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium mb-1">Phone (+91 format)</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91 98765 43210"
          className={`w-full px-4 py-2 border rounded ${
            errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
          }`}
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>

      {/* Save Status */}
      {saveStatus === 'saving' && <p className="text-blue-500">Saving...</p>}
      {saveStatus === 'saved' && <p className="text-green-500">✓ Saved!</p>}
      {saveStatus === 'error' && <p className="text-red-500">Error saving</p>}

      {/* Submit */}
      <button
        type="submit"
        disabled={saveStatus === 'saving'}
        className="w-full bg-blue-500 text-white py-2 rounded font-medium hover:bg-blue-600 disabled:opacity-50"
      >
        {saveStatus === 'saving' ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  );
}
```

---

### Example 4: User Info in Header

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

export default function HeaderUser() {
  const { user, getInitials } = useUser();

  return (
    <div className="flex items-center gap-4 px-4 py-3 bg-gray-100 rounded">
      {/* Avatar */}
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
        {getInitials()}
      </div>

      {/* User Info */}
      <div className="flex-1">
        <p className="font-semibold text-gray-900">{user.name}</p>
        <p className="text-xs text-gray-600">{user.email}</p>
      </div>

      {/* Action */}
      <Link
        to="/profile"
        className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Edit Profile
      </Link>
    </div>
  );
}
```

---

### Example 5: Phone Validation Utilities

```javascript
import {
  validateIndianPhone,
  formatIndianPhone,
  getCleanPhone,
  isValidIndianPhone,
} from '../utils/phoneValidation';

// Example 1: Validate phone
const result = validateIndianPhone('+91 98765 43210');
console.log(result);
// { isValid: true, error: null }

// Example 2: Format phone
const formatted = formatIndianPhone('9876543210');
console.log(formatted);
// '+91 98765 43210'

// Example 3: Get clean phone (digits only)
const clean = getCleanPhone('+91-98765-43210');
console.log(clean);
// '919876543210'

// Example 4: Quick validation check
if (isValidIndianPhone(phoneInput)) {
  console.log('Valid phone number!');
}

// Example 5: In a form validator
function validatePhoneField(phone) {
  const validation = validateIndianPhone(phone);
  return {
    isValid: validation.isValid,
    error: validation.error,
    formatted: validation.isValid ? formatIndianPhone(phone) : phone
  };
}
```

---

### Example 6: Storage Utilities

```javascript
import * as storage from '../utils/localStorage';

// Save profile
const profile = {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+91 98765 43210',
  role: 'patient'
};
storage.saveUserProfile(profile);

// Get profile
const saved = storage.getUserProfile();
console.log(saved);

// Update individual fields
storage.saveUserName('Jane Doe');
storage.saveUserEmail('jane@example.com');
storage.saveUserPhone('+91 99888 77777');

// Get individual fields
const name = storage.getUserName();
const email = storage.getUserEmail();
const phone = storage.getUserPhone();

// Get all data at once
const all = storage.getAllUserData();
console.log(all);
// {
//   profile: { ... },
//   name: 'Jane Doe',
//   email: 'jane@example.com',
//   phone: '+91 99888 77777',
//   role: 'patient',
//   profileImage: null
// }

// Clear all data (logout)
storage.clearUserData();
```

---

### Example 7: Conditional Rendering Based on User

```javascript
import React from 'react';
import { useUser } from '../contexts/UserContext';

export default function RoleBasedComponent() {
  const { user } = useUser();

  return (
    <div>
      {/* Show different content for different roles */}
      {user.role === 'doctor' && (
        <div className="bg-blue-50 p-4 rounded">
          <h2>Doctor Dashboard</h2>
          <p>Manage your patients</p>
        </div>
      )}

      {user.role === 'patient' && (
        <div className="bg-green-50 p-4 rounded">
          <h2>Patient Dashboard</h2>
          <p>View your health records</p>
        </div>
      )}

      {user.role === 'admin' && (
        <div className="bg-purple-50 p-4 rounded">
          <h2>Admin Dashboard</h2>
          <p>Manage system settings</p>
        </div>
      )}

      {/* Show specific actions */}
      {user.email === 'john@example.com' && (
        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">
          Special Action for John
        </button>
      )}
    </div>
  );
}
```

---

### Example 8: Loading and Error States

```javascript
import React from 'react';
import { useUser } from '../contexts/UserContext';

export default function UserStatus() {
  const { user, isLoading, error, saveStatus } = useUser();

  // Loading state
  if (isLoading) {
    return (
      <div className="p-4 text-center">
        <div className="animate-spin w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-2">Loading user data...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded text-red-800">
        <p className="font-medium">Error loading user data</p>
        <p className="text-sm mt-1">{error}</p>
      </div>
    );
  }

  // Save status
  return (
    <div>
      {saveStatus === 'saving' && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded text-blue-800">
          📝 Saving your changes...
        </div>
      )}
      {saveStatus === 'saved' && (
        <div className="p-3 bg-green-50 border border-green-200 rounded text-green-800">
          ✓ Your changes have been saved
        </div>
      )}
      {saveStatus === 'error' && (
        <div className="p-3 bg-red-50 border border-red-200 rounded text-red-800">
          ✗ Error saving changes
        </div>
      )}

      {/* User data */}
      <div className="mt-4">
        <h2 className="text-lg font-bold">{user.name}</h2>
        <p>{user.email}</p>
      </div>
    </div>
  );
}
```

---

### Example 9: Custom Hook for User Operations

```javascript
import { useUser } from '../contexts/UserContext';
import { validateIndianPhone, formatIndianPhone } from '../utils/phoneValidation';

export function useUserOperations() {
  const { user, updateUser, saveStatus } = useUser();

  const updateProfile = async (updates) => {
    // Validate all fields
    const errors = {};

    if (updates.name && updates.name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (updates.email && !updates.email.includes('@')) {
      errors.email = 'Invalid email format';
    }

    if (updates.phone) {
      const validation = validateIndianPhone(updates.phone);
      if (!validation.isValid) {
        errors.phone = validation.error;
      }
    }

    if (Object.keys(errors).length > 0) {
      return { success: false, errors };
    }

    // Format phone if updating
    const formattedUpdates = {
      ...updates,
      phone: updates.phone ? formatIndianPhone(updates.phone) : undefined
    };

    return await updateUser(formattedUpdates);
  };

  const getDisplayName = () => {
    return user.name || 'User';
  };

  const getDisplayEmail = () => {
    return user.email || 'No email set';
  };

  const getDisplayPhone = () => {
    return user.phone || 'No phone set';
  };

  return {
    updateProfile,
    getDisplayName,
    getDisplayEmail,
    getDisplayPhone,
    user,
    saveStatus
  };
}

// Usage:
export default function MyComponent() {
  const { getDisplayName, getDisplayPhone, updateProfile } = useUserOperations();

  return (
    <div>
      <h1>Hello, {getDisplayName()}</h1>
      <p>Phone: {getDisplayPhone()}</p>
      <button onClick={() => updateProfile({ phone: '9876543210' })}>
        Update Phone
      </button>
    </div>
  );
}
```

---

### Example 10: Dashboard with User Profile Integration

```javascript
import React from 'react';
import { useUser } from '../contexts/UserContext';
import Navbar from './Navbar';

export default function CompleteDashboard() {
  const { user, getInitials, saveStatus } = useUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg p-8 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/30 border-2 border-white flex items-center justify-center">
              <span className="text-2xl font-bold">{getInitials()}</span>
            </div>
            <div>
              <p className="text-sm opacity-90">Welcome back</p>
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-sm opacity-75">{user.role}</p>
            </div>
          </div>
        </div>

        {/* Status Messages */}
        {saveStatus === 'saved' && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded">
            ✓ Profile updated successfully
          </div>
        )}

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold mb-2">Account</h3>
            <p className="text-gray-600">{user.email}</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold mb-2">Phone</h3>
            <p className="text-gray-600">{user.phone}</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold mb-2">Role</h3>
            <p className="text-gray-600 capitalize">{user.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## 🎓 Key Patterns

### Pattern 1: Always Use Await
```javascript
// ✓ Correct
const result = await updateUser({ name: 'John' });
if (result.success) {
  console.log('Updated!');
}

// ✗ Wrong
updateUser({ name: 'John' });
```

### Pattern 2: Validate Before Updating
```javascript
// ✓ Correct
const validation = validateIndianPhone(phone);
if (validation.isValid) {
  updateUser({ phone });
}

// ✗ Wrong
updateUser({ phone }); // Might be invalid
```

### Pattern 3: Handle All Save States
```javascript
// ✓ Correct
if (saveStatus === 'saving') { /* show loading */ }
if (saveStatus === 'saved') { /* show success */ }
if (saveStatus === 'error') { /* show error */ }

// ✗ Wrong
if (saveStatus) { /* only checks if exists */ }
```

### Pattern 4: Format Phone Before Saving
```javascript
// ✓ Correct
const formatted = formatIndianPhone(phone);
updateUser({ phone: formatted });

// ✗ Wrong
updateUser({ phone }); // User input might be messy
```

---

## 🚀 Running the Examples

All examples are ready to copy-paste into your components. Just:

1. Import `useUser` from context
2. Import utilities as needed
3. Use the logic in your component
4. Adapt styling to your needs

Happy coding! 🎉
