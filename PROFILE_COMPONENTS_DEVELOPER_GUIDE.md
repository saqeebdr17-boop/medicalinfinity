# Profile Components - Developer Quick Reference

## 🎯 Quick Start

### Import Components
```javascript
import { useProfile } from '../contexts/ProfileContext';
import ProfileImageUpload from './ProfileImageUpload';
import ProfileForm from './ProfileForm';
import { validation } from '../utils/profileValidation';
```

### Use Profile Data
```javascript
function MyComponent() {
  const { profile, updateProfile, removeProfileImage, isLoading, saveStatus } = useProfile();
  
  return (
    <div>
      <h1>{profile.name}</h1>
      <p>{profile.email}</p>
      <p>{profile.phone}</p>
    </div>
  );
}
```

## 📦 Component APIs

### useProfile Hook
**Location**: `src/contexts/ProfileContext.jsx`

**Returns:**
```javascript
{
  profile: {
    name: string,
    email: string,
    phone: string,
    profileImage: string | null
  },
  updateProfile: (updates) => void,
  removeProfileImage: () => void,
  isLoading: boolean,
  saveStatus: '' | 'saving' | 'saved' | 'error'
}
```

**Example:**
```javascript
const { profile, updateProfile } = useProfile();
updateProfile({ name: 'John Doe', phone: '+91 9876 5432 10' });
```

---

### ProfileImageUpload Component
**Location**: `src/components/ProfileImageUpload.jsx`

**Props:**
```javascript
{
  imageUrl: string | null,           // Current image (base64) or null
  onImageChange: (data: string) => void,  // Called when user selects image
  onImageRemove: () => void,         // Called when user clicks delete
  userName: string                   // For default avatar
}
```

**Example:**
```javascript
<ProfileImageUpload
  imageUrl={profile.profileImage}
  onImageChange={(imageData) => updateProfile({ profileImage: imageData })}
  onImageRemove={() => removeProfileImage()}
  userName={profile.name}
/>
```

**Features:**
- Click camera icon to upload
- Shows preview as base64
- Delete icon removes image
- Validates: JPG/PNG/GIF/WebP, max 5MB
- Default avatar via ui-avatars.com

---

### ProfileForm Component
**Location**: `src/components/ProfileForm.jsx`

**Props:**
```javascript
{
  profile: {
    name: string,
    email: string,
    phone: string
  },
  onUpdate: (updates) => void,       // Called when user updates field
  saveStatus: string,                // '', 'saving', 'saved', 'error'
  isLoading: boolean                 // Loading state
}
```

**Example:**
```javascript
<ProfileForm
  profile={profile}
  onUpdate={updateProfile}
  saveStatus={saveStatus}
  isLoading={isLoading}
/>
```

**Features:**
- Name field with validation
- Email field (read-only)
- Phone field with auto-formatting
- Shows validation errors
- Status indicators (✅ Saved, ⏳ Saving, ❌ Error)

---

## 🔧 Validation Utilities

**Location**: `src/utils/profileValidation.js`

### validateEmail(email)
```javascript
const result = validation.validateEmail('user@example.com');
// Returns: { isValid: true, error: null }

const result = validation.validateEmail('invalid-email');
// Returns: { isValid: false, error: 'Please enter a valid email address' }
```

### validateName(name)
```javascript
const result = validation.validateName('John Doe');
// Returns: { isValid: true, error: null }

const result = validation.validateName('J');
// Returns: { isValid: false, error: 'Name must be at least 2 characters' }
```

### validateIndiaPhone(phone)
```javascript
const result = validation.validateIndiaPhone('9876543210');
// Returns: { 
//   isValid: true, 
//   formatted: '+91 9876 543210',
//   error: null,
//   digitsOnly: '9876543210'
// }

const result = validation.validateIndiaPhone('123');
// Returns: { 
//   isValid: false, 
//   formatted: null,
//   error: 'Phone number must be exactly 10 digits',
//   digitsOnly: '123'
// }
```

### validateImageFile(file)
```javascript
const result = validation.validateImageFile(fileObject);
// Returns: { isValid: true, error: null }

const result = validation.validateImageFile(largeFile);
// Returns: { isValid: false, error: 'File size must be less than 5MB' }
```

---

## 🔄 Complete Usage Example

```javascript
import React from 'react';
import { useProfile } from '../contexts/ProfileContext';
import ProfileImageUpload from './ProfileImageUpload';
import ProfileForm from './ProfileForm';

export default function MyProfile() {
  const {
    profile,
    updateProfile,
    removeProfileImage,
    isLoading,
    saveStatus
  } = useProfile();

  const handleImageChange = (imageData) => {
    updateProfile({ profileImage: imageData });
  };

  const handleImageRemove = () => {
    removeProfileImage();
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Image Upload */}
      <div>
        <ProfileImageUpload
          imageUrl={profile.profileImage}
          onImageChange={handleImageChange}
          onImageRemove={handleImageRemove}
          userName={profile.name}
        />
      </div>

      {/* Form */}
      <div className="lg:col-span-2">
        <ProfileForm
          profile={profile}
          onUpdate={updateProfile}
          saveStatus={saveStatus}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
```

---

## 🎨 Styling Reference

### Tailwind Classes Used

**Images:**
```css
rounded-full              /* Circular image */
w-40 h-40               /* Size */
object-cover            /* Image fill */
border-4 border-blue-500 /* Border */
shadow-lg                /* Shadow */
```

**Forms:**
```css
border-slate-700        /* Dark borders */
bg-slate-800            /* Dark background */
text-white              /* Text color */
focus:border-blue-500   /* Focus state */
focus:ring-blue-500     /* Focus ring */
```

**Icons:**
```css
text-blue-500           /* Icon color */
hover:text-blue-600     /* Hover state */
transition-colors       /* Animation */
```

---

## 🔌 Data Flow

```
User Input
    ↓
ProfileForm / ProfileImageUpload
    ↓
onUpdate / onImageChange callback
    ↓
updateProfile (ProfileContext)
    ↓
Debounce (1 second)
    ↓
Save to localStorage + updateProfile()
    ↓
Save Status: 'saving' → 'saved'
    ↓
Display Status Message
```

---

## 🌳 Component Tree

```
Profile.jsx (main page)
├── Navbar
├── ProfileCard (sticky sidebar)
│   └── ProfileImageUpload
│       └── Image preview + camera + trash icons
├── ProfileForm
│   ├── Name input field
│   ├── Email input field (disabled)
│   ├── Phone input field
│   ├── Validation messages
│   └── Status indicators
└── ProfileDemo (shows saved data)
```

---

## 🧩 Used Hooks

```javascript
// From React
useState              // Manage component state
useEffect            // Side effects
useContext           // Access ProfileContext

// From custom
useProfile           // Custom hook from ProfileContext
```

---

## 💾 LocalStorage Structure

**Key**: `userProfile`

**Value**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876 5432 10",
  "profileImage": "data:image/jpeg;base64,/9j/4AAQSkZJ..."
}
```

---

## 🔐 Field Constraints

| Field | Type | Min | Max | Pattern | Example |
|-------|------|-----|-----|---------|---------|
| Name | String | 2 | 100 | Letters, spaces | John Doe |
| Email | String | 5 | 255 | user@domain.com | john@example.com |
| Phone | String | 10 | 10 | +91 XXXX XXXX XX | +91 9876 5432 10 |
| Image | File | - | 5MB | JPG/PNG/GIF/WebP | image.jpg |

---

## ⚡ Performance Tips

1. **Use React.memo** for components that receive props:
```javascript
export default React.memo(ProfileForm);
```

2. **Optimize re-renders** with useCallback:
```javascript
const handleImageChange = useCallback((data) => {
  updateProfile({ profileImage: data });
}, [updateProfile]);
```

3. **Lazy load images**:
```javascript
<img loading="lazy" src={imageUrl} alt="Profile" />
```

---

## 🐛 Common Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| Image not displaying | Base64 too long | Use image compression |
| Phone format breaking | Extra spaces | Use `phone.replace(/\s/g, '')` |
| Auto-save not working | Debounce conflict | Check window.profileSaveTimeout |
| Email editable | Missing disabled attr | Add `disabled` and `readOnly` |
| Dark theme broken | Missing Tailwind config | Verify tailwind.config.js |

---

## 📚 Related Files

- `src/contexts/ProfileContext.jsx` - State management
- `src/components/Profile.jsx` - Main page
- `src/components/ProfileImageUpload.jsx` - Image component
- `src/components/ProfileForm.jsx` - Form component
- `src/utils/profileValidation.js` - Validation utilities
- `src/components/ProfileDemo.jsx` - Display component

---

## 🎯 Testing Checklist

- [ ] Image uploads and displays
- [ ] Image deletes successfully
- [ ] Phone formats as user types
- [ ] Email is read-only
- [ ] Name validation works
- [ ] Auto-save works (1 second delay)
- [ ] Save status displays correctly
- [ ] Data persists after refresh
- [ ] Error messages appear

---

## 🚀 Deployment Checklist

- [ ] All files created successfully
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Dark theme consistent
- [ ] Image compression working
- [ ] LocalStorage working
- [ ] All validations passing

---

**Quick Links:**
- [Full Documentation](./PROFILE_SETTINGS_DOCUMENTATION.md)
- [Implementation Status](./IMPLEMENTATION_COMPLETE.md)
- [Patient Report Features](./PATIENT_LIST_FEATURES.md)

**Version**: 1.0.0  
**Status**: ✅ Production Ready
