# Notification Preferences - Visual Architecture Guide

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER INTERFACE (React)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Profile Page (/profile)                                        │
│  ├─ Personal Information Section                                │
│  ├─ Change Password Section                                     │
│  └─ Notification Preferences Section ✨ NEW                     │
│     │                                                            │
│     ├─ Reminders Section                                        │
│     │  ├─ Email ☐         SMS ☐         In-App ☐              │
│     │  └─ [Select All] toggle                                   │
│     │                                                            │
│     ├─ Confirmations Section                                    │
│     │  ├─ Email ☐         SMS ☐         In-App ☐              │
│     │  └─ [Select All] toggle                                   │
│     │                                                            │
│     └─ [Save Preferences] button                                │
│                                                                  │
└────────────────────┬────────────────────────────────────────────┘
                     │
        ┌────────────┴──────────────┐
        │   React Services           │
        ├───────────────────────────┼──────────────────┐
        │                           │                  │
        v                           v                  v
┌──────────────────┐  ┌──────────────────┐  ┌─────────────────────┐
│ Notification    │  │  Notification    │  │  When Sending       │
│ Service         │  │  Sender          │  │  Notifications      │
├──────────────────┤  ├──────────────────┤  ├─────────────────────┤
│                  │  │                  │  │                     │
│ • fetch Prefs   │  │ • sendNotif()   │  │ Call during:        │
│ • save Prefs    │  │ • check enabled │  │ • Appointments      │
│ • check enabled │  │ • send via...   │  │ • Bookings          │
│ • get summary   │  │ • email         │  │ • Lab results       │
│                  │  │ • SMS           │  │ • Messages          │
└────────┬─────────┘  │ • in-app        │  │ • Prescriptions     │
         │             │                │  │ • Reminders         │
         └─────────────┼────────────────┘  │ • etc...            │
                       │                     │                    │
                       └─────────────────────┴────────────────────┘
                                │
                ┌───────────────┴────────────────┐
                │      HTTP REST API             │
                │   (Backend/Express.js)         │
                │                                │
        ┌───────v────────────────────────────┐
        │  API Endpoints                      │
        ├─────────────────────────────────────┤
        │                                     │
        │  GET /api/users/:id/notification-  │──┐
        │      preferences                    │  │
        │                                     │  │
        │  PUT /api/users/:id/notification-  │──┤
        │      preferences                    │  │
        │                                     │  │
        │  (+ Notification sending helpers)  │  │
        │                                     │  │
        └─────────────────────────────────────┘  │
                        │                         │
        ┌───────────────┴──────────────┐          │
        │    DATABASE OPERATION         │         │
        ├───────────────────────────────┤         │
        │                               │         │
        │  users table                  │         │
        │  {                            │         │
        │    id: 123,                   │         │
        │    name: "John Doe",          │         │
        │    email: "john@...",         │         │
        │    notification_preferences: {│◄────────┘
        │      reminders: {             │
        │        email: true,           │
        │        sms: false,            │
        │        in-app: true           │
        │      },                       │
        │      confirmations: {         │
        │        email: true,           │
        │        sms: true,             │
        │        in-app: true           │
        │      }                        │
        │    }                          │
        │  }                            │
        │                               │
        └───────────────────────────────┘
```

---

## Data Flow Diagram

### Loading Preferences
```
User opens Profile
       └─> NotificationPreferences component mounts
               └─> useEffect triggers
                   └─> fetchUserPreferences(userId)
                       └─> API GET /api/users/:userId/notification-preferences
                           └─> Database query
                               └─> Return preferences object
                                   └─> setPreferences(data)
                                       └─> Component renders checkboxes
```

### Saving Preferences
```
User toggles checkbox
       └─> handlePreferenceChange() called
           └─> setPreferences(updated)
               └─> Component re-renders

User clicks "Save Preferences"
       └─> handleSavePreferences() called
           └─> saveUserPreferences(userId, prefs)
               └─> API PUT /api/users/:userId/notification-preferences
                   └─> Backend validates data
                       └─> Database update
                           └─> Return success
                               └─> Show success message
```

### Sending Notifications (After Preferences Set)
```
Notification triggered (e.g., appointment)
       └─> sendNotification({preferences, type, title, message})
           └─> System checks enabled channels
               ├─> Email enabled? → Send email
               ├─> SMS enabled?   → Send SMS
               └─> In-App enabled? → Save to notifications DB
                   └─> Resolve with sentChannels array
                       └─> Show confirmation to user
```

---

## Component Interaction Map

```
Profile.jsx
│
├─ Imports: NotificationPreferences
│
└─ Renders:
   ├─ Navbar
   ├─ Personal Information Form
   ├─ Change Password Form
   └─ NotificationPreferences.jsx ✨
      │
      ├─ State:
      │  ├─ preferences (object)
      │  ├─ loading (boolean)
      │  ├─ saving (boolean)
      │  ├─ successMessage (string)
      │  └─ errorMessage (string)
      │
      ├─ Effects:
      │  └─ useEffect → loadPreferences()
      │
      ├─ Functions:
      │  ├─ loadPreferences()
      │  ├─ handlePreferenceChange()
      │  ├─ handleSavePreferences()
      │  ├─ toggleAllChannels()
      │  └─ areAllChannelsEnabled()
      │
      ├─ Imports:
      │  ├─ fetchUserPreferences (notificationService.js)
      │  └─ saveUserPreferences (notificationService.js)
      │
      └─ UI Elements:
         ├─ Reminders Section
         │  ├─ Checkbox: Email
         │  ├─ Checkbox: SMS
         │  ├─ Checkbox: In-App
         │  └─ Button: Select All
         │
         ├─ Confirmations Section
         │  ├─ Checkbox: Email
         │  ├─ Checkbox: SMS
         │  ├─ Checkbox: In-App
         │  └─ Button: Select All
         │
         ├─ Summary Box
         └─ Save Button
```

---

## Decision Tree - Should Send Notification?

```
                    Send Notification?
                           │
        ┌──────────────────┴──────────────────┐
        │                                     │
    Has user disabled                    YES ─┘
    all notifications?                       
        │                                     
    NO ┘                                      

Has preferences for type?                     
        │                                     
    YES┘                                      
        │
        ├─> Email enabled?        ─────────> Send Email
        │                                │
        ├─> SMS enabled?           ─────> Send SMS
        │                                │
        └─> In-App enabled?        ─────> Save In-App
                                         │
                                    ┌────┴─────┐
                                    │           │
                                Notify User  Log Event
```

---

## Preference Matrix

```
                    EMAIL               SMS                 IN-APP
REMINDERS:
Type:          Notifications      Phone Messages      Dashboard/App
Description:   Periodic updates   Text messages       In-application
               sent to email      sent to phone       notifications
Example:       "Appointment       "Appointment        Red badge with
               tomorrow at        tomorrow at         notification count
               10 AM"             10 AM"              

CONFIRMATIONS:
Type:          Email              Text Messages       Application
               Confirmation       Notification       Notification
Description:   Action confirmed   Quick alert via     Immediate in-app
               via email          SMS text            feedback
Example:       "Your appt         "Appt              "Booking
               has been          confirmed"         Confirmed ✓"
               confirmed"
```

---

## User Flow

```
Step 1: User navigates to Profile
        ↓
        [Profile Page Loads]
        ↓
Step 2: Component mounts, fetches current preferences
        ↓
        [Loading spinner shows]
        ↓
Step 3: Preferences loaded, checkboxes display current state
        ↓
        [User sees which channels are enabled]
        ↓
Step 4: User makes changes by toggling checkboxes
        ↓
        [Form shows unsaved changes]
        ↓
Step 5: User clicks "Save Preferences"
        ↓
        [Button shows "Saving..." state]
        ↓
Step 6: API request sent to backend
        ↓
        [Backend validates and saves]
        ↓
Step 7: Success message shown
        ↓
        [✓ "Preferences saved successfully!"]
        ↓
Step 8: User leaves page or continues browsing
        ↓
        [When future notifications are sent, 
         system respects these preferences]
```

---

## Environment Setup

```
Frontend (.env or process.env)
├─ REACT_APP_API_URL = "http://localhost:3000/api"
└─ (Any other API configs)

Backend (.env)
├─ DATABASE_URL = "postgresql://..."
├─ EMAIL_SERVICE_KEY = "..."
├─ SMS_SERVICE_KEY = "..."
└─ (Other backend configs)

Database
├─ users table
│  └─ notification_preferences column (JSON/JSONB)
└─ notifications table (for in-app)
   ├─ user_id
   ├─ title
   ├─ message
   ├─ type
   └─ read (boolean)
```

---

## File Dependencies

```
Profile.jsx
    ├─ Imports: NotificationPreferences
    │
NotificationPreferences.jsx
    ├─ Imports: fetchUserPreferences, saveUserPreferences
    │           (from notificationService.js)
    ├─ Depends on: React hooks, sessionStorage for userId
    │
notificationService.js
    ├─ Exports: API functions for fetch/save
    ├─ Depends on: fetch API, environment variables
    │
notificationSender.js
    ├─ Imports: isChannelEnabled, getEnabledChannels
    │           (from notificationService.js)
    ├─ Exports: sendNotification function
    ├─ Used by: Any component/function that sends notifications
    │
Backend (Express)
    ├─ GET /api/users/:userId/notification-preferences
    ├─ PUT /api/users/:userId/notification-preferences
    ├─ Uses: Database queries, validation functions
```

---

## Summary of Connections

| Component | Calls | Receives |
|-----------|-------|----------|
| Profile.jsx | Renders NotificationPreferences | Updated preferences |
| NotificationPreferences.jsx | Calls API service | Preferences data |
| notificationService.js | Makes HTTP requests | JSON response |
| Backend API | Queries database | Preferences object |
| Database | Stores preferences | User data |
| notificationSender.js | Checks notificationService | Enabled channels |
| Any notifying component | Calls notificationSender | Sent channels info |

---

## Success Indicators

✅ Preferences load when component mounts  
✅ Checkboxes reflect current preferences  
✅ Toggling checkboxes updates local state  
✅ "Select All" toggles all channels for type  
✅ Summary updates in real-time  
✅ Save button sends request to backend  
✅ Success message displays on save  
✅ Preferences persist after page refresh  
✅ Notifications sent only via enabled channels  
✅ Error messages display on failure  

---

**Visual Guide Complete** ✨
