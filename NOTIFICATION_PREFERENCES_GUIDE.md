# Notification Preferences Feature - Complete Implementation Guide

## Overview

This documentation covers the complete implementation of a user notification preferences feature that allows users to customize how they receive notifications through different channels (Email, SMS, In-App) for various notification types (Reminders, Confirmations).

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Frontend Implementation](#frontend-implementation)
3. [Backend Implementation](#backend-implementation)
4. [API Endpoints](#api-endpoints)
5. [Database Schema](#database-schema)
6. [Integration Guide](#integration-guide)
7. [Testing & Examples](#testing--examples)

---

## Architecture Overview

### Components

```
┌─────────────────────────────────────────────────────┐
│           React Frontend (React 18+)                │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Profile.jsx                                        │
│  └─ NotificationPreferences.jsx                     │
│     ├─ Fetches preferences from backend             │
│     ├─ Displays checkboxes for each channel/type    │
│     └─ Saves preferences back to backend            │
│                                                     │
│  Services:                                          │
│  ├─ notificationService.js                          │
│  │  └─ API calls (fetch/save preferences)           │
│  └─ notificationSender.js                           │
│     └─ Respects preferences when sending notifs     │
└─────────────────────────────────────────────────────┘
          │
          │ HTTP Requests (REST API)
          ▼
┌─────────────────────────────────────────────────────┐
│         Node.js/Express Backend                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Routes:                                            │
│  GET  /api/users/:userId/notification-preferences  │
│  PUT  /api/users/:userId/notification-preferences  │
│                                                     │
│  Controllers:                                       │
│  ├─ getNotificationPreferences()                    │
│  └─ saveNotificationPreferences()                   │
│                                                     │
│  Helpers:                                           │
│  ├─ shouldSendNotification()                        │
│  └─ sendNotificationWithPreferences()               │
│                                                     │
└─────────────────────────────────────────────────────┘
          │
          │ Database Queries
          ▼
┌─────────────────────────────────────────────────────┐
│      Database (PostgreSQL / MongoDB / MySQL)        │
├─────────────────────────────────────────────────────┤
│                                                     │
│  users table:                                       │
│  ├─ id                                              │
│  ├─ name                                            │
│  ├─ email                                           │
│  ├─ notification_preferences (JSON/JSONB)          │
│  └─ ...other fields...                              │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## Frontend Implementation

### 1. NotificationPreferences Component

**Location:** `src/components/NotificationPreferences.jsx`

**Features:**
- Fetches current user preferences on component mount
- Displays checkboxes for each channel/type combination
- Provides "Select All" toggle per notification type
- Shows preference summary
- Handles errors and loading states
- Saves preferences back to the backend

**Key Props & State:**

```javascript
// State
const [preferences, setPreferences] = useState({
  reminders: {
    email: true,
    sms: false,
    'in-app': true
  },
  confirmations: {
    email: true,
    sms: true,
    'in-app': true
  }
});

// Constants
const CHANNELS = ['email', 'sms', 'in-app'];
const TYPES = ['reminders', 'confirmations'];
```

**Usage in Profile Component:**

```jsx
import NotificationPreferences from './NotificationPreferences';

export default function Profile() {
  return (
    <div>
      {/* other profile sections */}
      <NotificationPreferences />
    </div>
  );
}
```

### 2. Notification Service

**Location:** `src/services/notificationService.js`

**Key Functions:**

#### `fetchUserPreferences(userId)`
Retrieves notification preferences for a user from the backend.

```javascript
const preferences = await fetchUserPreferences('user123');
// Expected Response:
// {
//   reminders: { email: true, sms: false, 'in-app': true },
//   confirmations: { email: true, sms: true, 'in-app': true }
// }
```

#### `saveUserPreferences(userId, preferences)`
Saves or updates notification preferences for a user.

```javascript
const preferences = {
  reminders: { email: true, sms: false, 'in-app': true },
  confirmations: { email: true, sms: true, 'in-app': true }
};
await saveUserPreferences('user123', preferences);
```

#### `isChannelEnabled(preferences, type, channel)`
Checks if a specific channel is enabled for a notification type.

```javascript
const shouldSendEmail = isChannelEnabled(preferences, 'reminders', 'email');
// Returns: true or false
```

#### `getEnabledChannels(preferences, type)`
Returns all enabled channels for a notification type.

```javascript
const channels = getEnabledChannels(preferences, 'reminders');
// Returns: ['email', 'in-app']
```

#### `hasNotificationsEnabled(preferences)`
Checks if user has any notifications enabled.

```javascript
if (hasNotificationsEnabled(preferences)) {
  // User has at least one channel enabled
}
```

### 3. Notification Sender Service

**Location:** `src/services/notificationSender.js`

**Key Function:**

#### `sendNotification(options)`
Sends a notification while respecting user preferences.

```javascript
import { sendNotification } from '../services/notificationSender';

await sendNotification({
  preferences: userPreferences,
  type: 'reminders', // or 'confirmations'
  title: 'Appointment Reminder',
  message: 'Your appointment is tomorrow at 10:00 AM',
  onSuccess: (result) => {
    console.log('Sent via:', result.sentChannels); // ['email', 'in-app']
  },
  onError: (error) => {
    console.error('Failed to send:', error);
  }
});
```

**Integration Example:**

```javascript
// In your component or service
import { sendNotification } from '../services/notificationSender';
import { fetchUserPreferences } from '../services/notificationService';

const handleAppointmentBooked = async (appointmentData) => {
  const user = JSON.parse(sessionStorage.getItem('user'));
  
  // Get user preferences
  const preferences = await fetchUserPreferences(user.id);
  
  // Send notification respecting preferences
  await sendNotification({
    preferences,
    type: 'confirmations',
    title: 'Appointment Confirmed',
    message: `Your appointment has been scheduled for ${appointmentData.date}`,
    onSuccess: (result) => {
      toast.success(`Notification sent via ${result.sentChannels.join(', ')}`);
    }
  });
};
```

---

## Backend Implementation

### 1. Express.js API Endpoints

**File Reference:** `notificationAPI.example.js`

#### GET `/api/users/:userId/notification-preferences`

Fetch user's notification preferences.

**Request:**
```bash
curl -X GET http://localhost:3000/api/users/user123/notification-preferences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token"
```

**Response (200):**
```json
{
  "success": true,
  "userId": "user123",
  "preferences": {
    "reminders": {
      "email": true,
      "sms": false,
      "in-app": true
    },
    "confirmations": {
      "email": true,
      "sms": true,
      "in-app": true
    }
  }
}
```

#### PUT `/api/users/:userId/notification-preferences`

Save or update user's notification preferences.

**Request:**
```bash
curl -X PUT http://localhost:3000/api/users/user123/notification-preferences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token" \
  -d '{
    "preferences": {
      "reminders": {
        "email": true,
        "sms": false,
        "in-app": true
      },
      "confirmations": {
        "email": true,
        "sms": true,
        "in-app": true
      }
    }
  }'
```

**Response (200):**
```json
{
  "success": true,
  "userId": "user123",
  "preferences": {
    "reminders": {
      "email": true,
      "sms": false,
      "in-app": true
    },
    "confirmations": {
      "email": true,
      "sms": true,
      "in-app": true
    }
  },
  "message": "Notification preferences updated successfully"
}
```

### 2. Implementation in Express

```javascript
// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const {
  getNotificationPreferences,
  saveNotificationPreferences
} = require('../controllers/notificationController');
const { authenticate } = require('../middleware/auth');

router.get(
  '/users/:userId/notification-preferences',
  authenticate,
  getNotificationPreferences
);

router.put(
  '/users/:userId/notification-preferences',
  authenticate,
  saveNotificationPreferences
);

module.exports = router;
```

### 3. Sending Notifications with Preferences

Example of respecting preferences when sending notifications:

```javascript
// controllers/notificationController.js

const sendAppointmentReminder = async (appointmentId) => {
  // Fetch appointment and user
  const appointment = await Appointment.findById(appointmentId).populate('user');
  const user = appointment.user;
  
  const notification = {
    type: 'reminders',
    title: 'Appointment Reminder',
    message: `Your appointment with ${appointment.doctor} is tomorrow at ${appointment.time}`
  };
  
  // Send notification respecting user preferences
  await sendNotificationWithPreferences(user, notification);
};

// Scheduling this to run 24 hours before appointment
cron.schedule('0 10 * * *', async () => {
  const tomorrowAppointments = await Appointment.find({
    appointmentDate: {
      $gte: new Date(),
      $lt: new Date(Date.now() + 24 * 60 * 60 * 1000)
    }
  });
  
  for (const appointment of tomorrowAppointments) {
    await sendAppointmentReminder(appointment._id);
  }
});
```

---

## Database Schema

### PostgreSQL

```sql
-- Add column to existing users table
ALTER TABLE users ADD COLUMN notification_preferences JSONB DEFAULT '{
  "reminders": {
    "email": true,
    "sms": false,
    "in-app": true
  },
  "confirmations": {
    "email": true,
    "sms": true,
    "in-app": true
  }
}';

-- Adding index for better performance
CREATE INDEX idx_user_notification_preferences ON users USING GIN (notification_preferences);

-- Full schema with users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'patient',
  notification_preferences JSONB DEFAULT '{
    "reminders": {
      "email": true,
      "sms": false,
      "in-app": true
    },
    "confirmations": {
      "email": true,
      "sms": true,
      "in-app": true
    }
  }',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### MongoDB

```javascript
// User document schema
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "password"],
      properties: {
        _id: { bsonType: "objectId" },
        name: { bsonType: "string" },
        email: { bsonType: "string" },
        phone: { bsonType: "string" },
        password: { bsonType: "string" },
        role: { bsonType: "string", enum: ["admin", "doctor", "staff", "patient"] },
        notification_preferences: {
          bsonType: "object",
          properties: {
            reminders: {
              bsonType: "object",
              properties: {
                email: { bsonType: "bool" },
                sms: { bsonType: "bool" },
                "in-app": { bsonType: "bool" }
              }
            },
            confirmations: {
              bsonType: "object",
              properties: {
                email: { bsonType: "bool" },
                sms: { bsonType: "bool" },
                "in-app": { bsonType: "bool" }
              }
            }
          }
        },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  }
});

// Create index for better query performance
db.users.createIndex({ email: 1 }, { unique: true });
```

### MySQL

```sql
-- Add column to users table
ALTER TABLE users ADD COLUMN notification_preferences JSON DEFAULT '{"reminders": {"email": true, "sms": false, "in-app": true}, "confirmations": {"email": true, "sms": true, "in-app": true}}';

-- Full schema
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'patient',
  notification_preferences JSON DEFAULT '{"reminders": {"email": true, "sms": false, "in-app": true}, "confirmations": {"email": true, "sms": true, "in-app": true}}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_email (email)
);
```

---

## Integration Guide

### Step 1: Setup Frontend

1. **Ensure Profile component includes NotificationPreferences:**

```jsx
// src/components/Profile.jsx
import NotificationPreferences from './NotificationPreferences';

export default function Profile() {
  return (
    <div>
      {/* existing profile sections */}
      <NotificationPreferences />
    </div>
  );
}
```

2. **Configure API endpoint in notificationService.js:**

```javascript
// src/services/notificationService.js
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
```

3. **Set environment variable in .env file:**

```
REACT_APP_API_URL=http://localhost:3000/api
```

### Step 2: Setup Backend

1. **Update database schema** (see Database Schema section above)

2. **Implement API endpoints** (see notificationAPI.example.js)

3. **Create middleware for authentication** (if not already present)

4. **Setup notification services** (Email, SMS, In-App)

### Step 3: Integrate Notification Sending

When sending any notification in your application:

```javascript
import { sendNotificationWithPreferences } from './helpers/notificationHelper';

// Before sending appointment confirmation
const user = await User.findById(userId);
const notification = {
  type: 'confirmations',
  title: 'Appointment Confirmed',
  message: 'Your appointment has been successfully scheduled'
};

await sendNotificationWithPreferences(user, notification);
// Will only send via emails/SMS/in-app that user has enabled
```

---

## Testing & Examples

### Frontend Testing

#### Test 1: Toggle Preferences
```javascript
// In your React test file
import { render, screen, fireEvent } from '@testing-library/react';
import NotificationPreferences from './NotificationPreferences';

describe('NotificationPreferences', () => {
  test('toggles email reminder checkbox', () => {
    render(<NotificationPreferences />);
    
    const emailCheckbox = screen.getByRole('checkbox', {
      name: /email/i
    });
    
    // Initially checked
    expect(emailCheckbox).toBeChecked();
    
    // Click to toggle
    fireEvent.click(emailCheckbox);
    expect(emailCheckbox).not.toBeChecked();
  });
});
```

#### Test 2: Save Preferences
```javascript
test('saves preferences when save button is clicked', async () => {
  const mockSave = jest.fn().mockResolvedValue({});
  
  render(<NotificationPreferences />);
  
  const saveButton = screen.getByRole('button', { name: /save/i });
  fireEvent.click(saveButton);
  
  await waitFor(() => {
    expect(mockSave).toHaveBeenCalled();
  });
});
```

### Backend Testing

#### Test 1: Get Preferences
```javascript
describe('GET /api/users/:userId/notification-preferences', () => {
  test('returns user preferences', async () => {
    const response = await request(app)
      .get('/api/users/user123/notification-preferences')
      .set('Authorization', 'Bearer token');
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('preferences');
    expect(response.body.preferences).toHaveProperty('reminders');
    expect(response.body.preferences).toHaveProperty('confirmations');
  });
});
```

#### Test 2: Save Preferences
```javascript
describe('PUT /api/users/:userId/notification-preferences', () => {
  test('updates user preferences', async () => {
    const preferences = {
      reminders: { email: true, sms: false, 'in-app': true },
      confirmations: { email: false, sms: true, 'in-app': true }
    };
    
    const response = await request(app)
      .put('/api/users/user123/notification-preferences')
      .set('Authorization', 'Bearer token')
      .send({ preferences });
    
    expect(response.status).toBe(200);
    expect(response.body.preferences).toEqual(preferences);
  });
});
```

### Example: Complete User Flow

```javascript
// User Flow Example
import { sendNotification } from './services/notificationSender';
import { fetchUserPreferences } from './services/notificationService';

async function handleAppointmentBooking(appointmentData) {
  try {
    const user = JSON.parse(sessionStorage.getItem('user'));
    
    // Step 1: Save appointment to database (your existing code)
    const appointment = await createAppointment(appointmentData);
    
    // Step 2: Fetch user's notification preferences
    const preferences = await fetchUserPreferences(user.id);
    
    // Step 3: Send confirmation notification respecting preferences
    await sendNotification({
      preferences,
      type: 'confirmations',
      title: 'Appointment Confirmed',
      message: `Your appointment with Dr. ${appointmentData.doctor} is scheduled for ${appointmentData.date}`,
      onSuccess: (result) => {
        showToast(`Confirmation sent via ${result.sentChannels.join(', ')}`);
      },
      onError: (error) => {
        console.error('Failed to send confirmation:', error);
        showToast('Could not send confirmation notification', 'error');
      }
    });
    
  } catch (error) {
    console.error('Error booking appointment:', error);
    showToast('Error booking appointment', 'error');
  }
}
```

---

## Common Issues & Solutions

### Issue 1: Preferences Not Loading
**Cause:** API endpoint not returning data  
**Solution:** Verify API endpoint is correctly implemented and returns proper JSON

### Issue 2: Changes Not Saving
**Cause:** Backend validation failing  
**Solution:** Check that preference values are boolean and follow the correct structure

### Issue 3: Notifications Still Sending
**Cause:** Notification sending logic not checking preferences  
**Solution:** Use `sendNotificationWithPreferences()` or check `isChannelEnabled()` before sending

---

## Next Steps

1. Implement the backend API endpoints using the provided examples
2. Set up database schema for your database system
3. Test the complete flow with sample data
4. Integrate with your email/SMS service providers
5. Deploy and monitor usage

