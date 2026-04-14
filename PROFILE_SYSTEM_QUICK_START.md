# 🚀 User Profile System - Quick Start Guide

## ✅ What's Been Implemented

A complete production-grade user profile system with:
- ✓ Global user state management (React Context)
- ✓ Persistent data storage (localStorage)
- ✓ Professional UI components
- ✓ Data validation (phone numbers)
- ✓ Real-time synchronization across all pages
- ✓ Mobile responsive design
- ✓ Accessibility features

---

## 📝 How to Use

### **1. Login and See Profile**

```javascript
// User logs in with name, email, password, role
// Automatically saved to UserContext
// Data persists across all pages

// In any component:
import { useUser } from '../contexts/UserContext';

export default function MyComponent() {
  const { user } = useUser();
  
  // user = {
  //   name: 'John Doe',
  //   email: 'john@example.com',
  //   phone: '+91 98765 43210',
  //   role: 'patient',
  //   profileImage: null
  // }
}
```

### **2. Display Welcome Message**

```javascript
const { user, getInitials } = useUser();

return (
  <div>
    <h1>Welcome, {user.name}!</h1>
    <p>Email: {user.email}</p>
    <p>Phone: {user.phone}</p>
  </div>
);
```

### **3. Edit Profile**

```javascript
// Click "Edit Profile" button
// Modal opens with current data
// Edit fields:
//   - Name: Any text (2+ chars)
//   - Email: Valid email format
//   - Phone: Indian format (+91XXXXXXXXXX)
// Click "Save Changes"
// Data updates everywhere instantly
```

### **4. Phone Number Format**

The system accepts Indian phone numbers:
```
✓ Valid:     +91 98765 43210
✓ Valid:     +919876543210
✓ Valid:     +91-98765-43210
✗ Invalid:   987654321 (no country code)
✗ Invalid:   +91 48765 43210 (starts with 4)
✗ Invalid:   +91 988765 43210 (11 digits)
```

---

## 📁 Files Created/Updated

### **New Files**
- `src/contexts/UserContext.jsx` - Global state management
- `src/components/EditProfileModal.jsx` - Edit profile modal
- `src/utils/localStorage.js` - Storage utilities
- `src/utils/phoneValidation.js` - Phone validation

### **Updated Files**
- `src/App.jsx` - Added UserProvider wrapper
- `src/components/Login.jsx` - Initialize UserContext on login
- `src/components/Profile.jsx` - Show user data from context
- `src/components/Navbar.jsx` - Display user info
- `src/components/PatientDashboard.jsx` - Dynamic welcome message

---

## 🎯 Key Components

### **UserContext Hook**
```javascript
import { useUser } from '../contexts/UserContext';

const {
  user,                    // Current user object
  updateUser,             // Function to update user
  getInitials,            // Get name initials
  saveStatus,             // 'saving' | 'saved' | 'error' | ''
  isLoading,              // Boolean
  initializeFromLogin,    // Called on login
  clearUser               // Called on logout
} = useUser();
```

### **EditProfileModal**
```javascript
<EditProfileModal
  isOpen={isOpen}
  onClose={handleClose}
  onSave={handleSave}
/>
```

### **localStorage Utilities**
```javascript
import * as storage from '../utils/localStorage';

storage.getUserProfile()      // Get full profile
storage.saveUserProfile(data) // Save full profile
storage.getUserName()         // Get name
storage.saveUserPhone(phone)  // Save phone
// ... many more helper functions
```

### **Phone Validation**
```javascript
import { validateIndianPhone, formatIndianPhone } from '../utils/phoneValidation';

const validation = validateIndianPhone('+91 98765 43210');
// { isValid: true, error: null }

const formatted = formatIndianPhone('9876543210');
// '+91 98765 43210'
```

---

## 🔄 Data Flow

```
User Logs In
    ↓
name + email captured
    ↓
initializeFromLogin() called
    ↓
UserContext updated
    ↓
localStorage updated
    ↓
All pages re-render with new data
    ↓
Navbar shows user name + avatar
    ↓
Dashboard shows welcome message
    ↓
User can click "Edit Profile"
    ↓
Modal opens
    ↓
Edit and save
    ↓
All pages update instantly
```

---

## 📊 Test Scenarios

### **Test 1: Login and See Data**
```
1. Go to login page
2. Name: "Alice Johnson"
3. Email: "alice@hospital.com"
4. Role: "Doctor"
5. Password: any
6. Sign in
7. ✓ Dashboard says "Welcome, Alice Johnson!"
8. ✓ Navbar shows "AJ" avatar
9. ✓ Profile page shows all info
```

### **Test 2: Edit Phone**
```
1. Click Edit Profile
2. Change phone to "9988776655"
3. Click Save
4. ✓ Phone formats to "+91 99887 76655"
5. ✓ All pages show new phone
6. ✓ Data persists after refresh
```

### **Test 3: Validation**
```
1. Click Edit Profile
2. Try to save with invalid phone "123456" (short)
3. ✓ Error: "Phone number must have exactly 10 digits after country code"
4. Try with "4876543210" (starts with 4)
5. ✓ Error: "Phone number must start with 6, 7, 8, or 9"
6. Try with "9876543210" (valid)
7. ✓ Saves successfully
```

### **Test 4: Persistence**
```
1. Login as "John"
2. Edit phone
3. Refresh page
4. ✓ Data still there
5. Go to different dashboard
6. ✓ Navbar still shows "John"
7. Go back to Profile
8. ✓ Edited phone still saved
```

---

## 🛠 Common Tasks

### **Add User Welcome to Any Page**
```javascript
import { useUser } from '../contexts/UserContext';

export default function MyPage() {
  const { user } = useUser();
  
  return <h1>Hello, {user.name}!</h1>;
}
```

### **Show Save Status**
```javascript
const { saveStatus } = useUser();

return (
  <>
    {saveStatus === 'saving' && <p>📝 Saving...</p>}
    {saveStatus === 'saved' && <p>✅ Saved!</p>}
    {saveStatus === 'error' && <p>❌ Error</p>}
  </>
);
```

### **Update User Email**
```javascript
const { updateUser } = useUser();

const handleEmailChange = async (newEmail) => {
  const result = await updateUser({ email: newEmail });
  if (result.success) alert('Email updated!');
};
```

### **Get User Initials**
```javascript
const { getInitials } = useUser();

// For "John Doe" returns "JD"
const initials = getInitials();
```

---

## 💾 Data Storage

### **localStorage (Permanent)**
```javascript
// Stored keys:
userProfile              // Full profile object
userPhone               // Phone number
userProfileImage        // Profile image (base64)
userEmail               // Email
userName                // Name
userRole                // Role
```

### **sessionStorage (Login Session)**
```javascript
// Stored keys:
userName                // Name from login
userEmail               // Email from login
userRole                // Role selected
user                    // Full user object
```

---

## 🎨 Customizations

### **Change Default Phone**
Edit `UserContext.jsx`:
```javascript
phone: localStorage.getItem('userPhone') || '+91 9999 9999 99', // ← Change this
```

### **Change Avatar Colors**
Components have `getAvatarColor()` function:
```javascript
const colors = [
  'from-blue-500 to-cyan-500',      // ← Edit these
  'from-purple-500 to-pink-500',
  // ...
];
```

### **Change Validation Rules**
Edit `phoneValidation.js`:
```javascript
// Change regex patterns
// Modify digit requirements
// Add new validations
```

---

## 📱 Mobile Support

- ✓ All components responsive
- ✓ Touch-friendly buttons
- ✓ Mobile navbar with menu
- ✓ Mobile modal works great
- ✓ Large text for readability

---

## ♿ Accessibility

- ✓ Keyboard navigation
- ✓ Screen reader friendly
- ✓ ARIA labels
- ✓ Focus states
- ✓ Error announcements
- ✓ Semantic HTML

---

## 🚨 Troubleshooting

**Data not saving?**
- Check if localStorage is enabled
- Look at browser console for errors
- Verify updateUser() result.success

**Avatar not showing?**
- Check user.name has at least 1 char
- Verify getInitials() returns 2 chars
- Check Tailwind classes are valid

**Phone validation failing?**
- Must be 10 digits after +91
- First digit must be 6-9
- No spaces in validation (formatted separately)

**Changes not syncing?**
- Ensure using useUser() hook
- Verify updateUser() is awaited
- Check browser Storage tab

---

## 📚 Files to Read

1. **UserContext.jsx** - Understand the state management
2. **EditProfileModal.jsx** - See form validation pattern
3. **phoneValidation.js** - Learn validation logic
4. **localStorage.js** - Understand storage helpers

---

## 🎓 Next Steps to Learn

1. Try adding a new field (like address)
2. Try using validation in another component
3. Try customizing colors and styles
4. Try updating modal UI
5. Try adding more dashboard integrations

---

## 📞 Quick Reference

| Task | Code |
|------|------|
| Get user data | `const { user } = useUser();` |
| Get user name | `user.name` |
| Get user email | `user.email` |
| Get user phone | `user.phone` |
| Get name initials | `getInitials()` |
| Update user | `updateUser({ name, email, phone })` |
| Show save status | `saveStatus === 'saved'` |
| Format phone | `formatIndianPhone(phone)` |
| Validate phone | `validateIndianPhone(phone)` |

---

**Status: ✅ Ready to Use**  
**Last Updated: April 14, 2026**  
**Version: 1.0.0**
