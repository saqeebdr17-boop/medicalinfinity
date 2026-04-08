# Notification Preferences - Quick Start Guide

## 📋 What's Included

This implementation provides a complete notification preferences system with:

- ✅ **Frontend Component** - React component with checkbox UI for notification settings
- ✅ **API Service** - Functions to fetch and save preferences
- ✅ **Notification Sender** - Logic to respect preferences when sending notifications
- ✅ **Backend Examples** - Complete Express.js API endpoint implementations
- ✅ **Database Schema** - SQL and MongoDB examples

---

## 🚀 Getting Started in 5 Minutes

### Step 1: View the Frontend Component

**File:** `src/components/NotificationPreferences.jsx`

This is already integrated into your Profile page. Users can:
- ✓ Enable/disable notifications by channel (Email, SMS, In-App)
- ✓ Enable/disable notifications by type (Reminders, Confirmations)
- ✓ Toggle "Select All" for each notification type
- ✓ See a summary of enabled channels
- ✓ Save preferences

### Step 2: Check the Services

**Files:**
- `src/services/notificationService.js` - API calls and helper functions
- `src/services/notificationSender.js` - Sending notifications while respecting preferences

**Quick Example:**

```javascript
import { sendNotification } from '../services/notificationSender';
import { fetchUserPreferences } from '../services/notificationService';

// Get user preferences
const preferences = await fetchUserPreferences(userId);

// Send notification respecting preferences
await sendNotification({
  preferences,
  type: 'reminders',
  title: 'Appointment Reminder',
  message: 'Your appointment is tomorrow at 10 AM',
  onSuccess: (result) => console.log('Sent via:', result.sentChannels),
  onError: (error) => console.error(error)
});
```

### Step 3: Setup Your Backend

Use the provided example file: `notificationAPI.example.js`

**Key Endpoints to Implement:**

```bash
GET  /api/users/:userId/notification-preferences
PUT  /api/users/:userId/notification-preferences
```

**Database Update:**

```sql
-- PostgreSQL
ALTER TABLE users ADD COLUMN notification_preferences JSONB DEFAULT '{"reminders": {"email": true, "sms": false, "in-app": true}, "confirmations": {"email": true, "sms": true, "in-app": true}}';
```

### Step 4: Configuration

1. **Set API URL in `.env`:**
   ```
   REACT_APP_API_URL=http://localhost:3000/api
   ```

2. **Or update in `notificationService.js`:**
   ```javascript
   const API_BASE_URL = 'http://your-backend-url/api';
   ```

### Step 5: Integration Points

Where to use the notification checking:

```javascript
// ❌ OLD: Send without checking preferences
await sendEmail(user.email, subject, message);

// ✅ NEW: Send only if enabled
import { isChannelEnabled } from '../services/notificationService';

if (isChannelEnabled(userPrefs, 'reminders', 'email')) {
  await sendEmail(user.email, subject, message);
}
```

---

## 📁 File Structure

```
src/
├── components/
│   ├── Profile.jsx (updated ✓)
│   └── NotificationPreferences.jsx (new ✓)
│
├── services/
│   ├── notificationService.js (new ✓)
│   └── notificationSender.js (new ✓)
│
└── data/
    └── mockNotifications.js (existing)

Root/
├── notificationAPI.example.js (new - Backend examples)
└── NOTIFICATION_PREFERENCES_GUIDE.md (new - Full guide)
```

---

## 🔑 Key Functions Reference

### In `notificationService.js`

| Function | Purpose | Returns |
|----------|---------|---------|
| `fetchUserPreferences(userId)` | Get user's preferences from backend | `Promise<Object>` |
| `saveUserPreferences(userId, prefs)` | Save preferences to backend | `Promise<Object>` |
| `isChannelEnabled(prefs, type, ch)` | Check if channel enabled | `boolean` |
| `getEnabledChannels(prefs, type)` | Get all enabled channels | `Array<string>` |
| `hasNotificationsEnabled(prefs)` | Check if any notif enabled | `boolean` |
| `getDefaultPreferences()` | Get default preferences | `Object` |

### In `notificationSender.js`

| Function | Purpose |
|----------|---------|
| `sendNotification(options)` | Send notification with preference checking |
| `shouldSendViaChannel(prefs, type, ch)` | Check if should send via channel |
| `getNotificationSummary(prefs)` | Get notification status summary |

---

## 💾 Preference Object Structure

```javascript
{
  reminders: {
    email: true,      // Send appointment reminders via email
    sms: false,       // Don't send appointment reminders via SMS
    'in-app': true    // Show appointment reminders in app
  },
  confirmations: {
    email: true,      // Send action confirmations via email
    sms: true,        // Send action confirmations via SMS
    'in-app': true    // Show action confirmations in app
  }
}
```

---

## 🧪 Quick Testing

### Test the Frontend Component

Visit: `/profile` → Scroll to "Notification Preferences"

**Manual Test Steps:**
1. Check/uncheck different channels
2. Use "Select All" toggle
3. Click "Save Preferences"
4. Verify success message
5. Refresh (should show saved preferences)

### Test the API Service

```javascript
// In browser console
import { fetchUserPreferences, saveUserPreferences } from './services/notificationService';

// Fetch current
const prefs = await fetchUserPreferences('user123');
console.log(prefs);

// Save modified
await saveUserPreferences('user123', {
  reminders: { email: true, sms: true, 'in-app': true },
  confirmations: { email: false, sms: true, 'in-app': true }
});
```

### Test Sending Notifications

```javascript
import { sendNotification } from './services/notificationSender';
import { fetchUserPreferences } from './services/notificationService';

const prefs = await fetchUserPreferences('user123');
const result = await sendNotification({
  preferences: prefs,
  type: 'reminders',
  title: 'Test Reminder',
  message: 'This is a test notification',
  onSuccess: (r) => console.log('Sent via:', r.sentChannels)
});
```

---

## 🔗 API Request Examples

### Fetch Preferences

```bash
curl -X GET http://localhost:3000/api/users/user123/notification-preferences \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Response:**
```json
{
  "success": true,
  "userId": "user123",
  "preferences": {
    "reminders": { "email": true, "sms": false, "in-app": true },
    "confirmations": { "email": true, "sms": true, "in-app": true }
  }
}
```

### Save Preferences

```bash
curl -X PUT http://localhost:3000/api/users/user123/notification-preferences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "preferences": {
      "reminders": { "email": true, "sms": false, "in-app": true },
      "confirmations": { "email": true, "sms": true, "in-app": true }
    }
  }'
```

---

## ⚙️ Configuration Options

### API Base URL

**Option 1: Environment Variable**
```bash
# .env file
REACT_APP_API_URL=http://your-backend-url/api
```

**Option 2: Direct Configuration**
```javascript
// notificationService.js - Line 11
const API_BASE_URL = 'http://localhost:3000/api';
```

### Default Preferences

Edit in `notificationService.js` → `getDefaultPreferences()`:

```javascript
export const getDefaultPreferences = () => {
  return {
    reminders: {
      email: true,        // Change to false if email off by default
      sms: false,         // Change as needed
      'in-app': true      // Change as needed
    },
    confirmations: {
      email: true,
      sms: true,
      'in-app': true
    }
  };
};
```

---

## 🛠️ Integration Checklist

- [ ] Frontend components added (✓ Already done)
- [ ] Services created (✓ Already done)
- [ ] Backend API endpoints created (Use `notificationAPI.example.js`)
- [ ] Database schema updated (Add `notification_preferences` column)
- [ ] Environment variables configured
- [ ] Notification sending logic updated to check preferences
- [ ] Tested in browser
- [ ] Tested API endpoints
- [ ] End-to-end testing completed

---

## 📚 Full Documentation

See `NOTIFICATION_PREFERENCES_GUIDE.md` for:
- Detailed architecture overview
- Complete API documentation
- Database schema examples
- Backend implementation guide
- Testing examples
- Troubleshooting

---

## 🎯 Usage Flow

```
User navigates to Profile
  ↓
Profile loads NotificationPreferences component
  ↓
Component fetches user preferences from backend
  ↓
User toggles checkboxes for channels/types
  ↓
User clicks "Save Preferences"
  ↓
Preferences saved to backend
  ↓
Later, when sending notifications:
  ├─ Check user preferences
  ├─ Send via Email (if enabled)
  ├─ Send via SMS (if enabled)
  └─ Save to In-App (if enabled)
```

---

## ✨ Features

✅ Multi-channel support (Email, SMS, In-App)  
✅ Multiple notification types (Reminders, Confirmations)  
✅ Checkbox interface for easy selection  
✅ Select/Deselect All per type  
✅ Live preferences summary  
✅ Error handling & user feedback  
✅ Loading states  
✅ Clean, reusable code  
✅ Responsive design  
✅ Full API integration ready  

---

## 📞 Support

For implementation issues, refer to:
1. **Quick Start:** This file
2. **Full Guide:** `NOTIFICATION_PREFERENCES_GUIDE.md`
3. **Backend Examples:** `notificationAPI.example.js`
4. **Component Code:** `src/components/NotificationPreferences.jsx`
5. **Services:** `src/services/notificationService.js` & `notificationSender.js`

---

**Status:** ✅ Ready to use  
**Last Updated:** February 10, 2026
