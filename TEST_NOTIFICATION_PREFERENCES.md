# 🧪 App Testing & Verification Guide

## Step-by-Step Testing Instructions

### 📝 STEP 1: Login to the Application

**URL:** http://localhost:3000

**Login Credentials (Use Any):**
- Username: `admin` or `doctor` or `staff` or `patient`
- Password: anything (the demo doesn't validate passwords)

**Expected Result:**
- ✅ Login page displays
- ✅ You can enter credentials
- ✅ Dashboard loads after clicking login
- ✅ Navbar appears at top with user options

---

### ✏️ STEP 2: Navigate to Profile Page

**Click:** Navbar → Profile icon/link

**Expected Result:**
- ✅ Profile page loads with user information
- ✅ Three main sections visible:
  1. Profile card (left side with avatar)
  2. Personal Information form
  3. Change Password form
  4. **✨ NEW: Notification Preferences section** (bottom)

---

### 🔔 STEP 3: Test Notification Preferences (Our New Feature!)

#### 3a. View Preferences
- Scroll down to "Notification Preferences" section
- **Expected:**
  - ✅ Two notification type sections: "Reminders" & "Confirmations"
  - ✅ Each has 3 channels: Email, SMS, In-App
  - ✅ Each channel has a checkbox
  - ✅ "Select All" toggle appears in each type section
  - ✅ Summary box shows enabled channels

#### 3b. Toggle Individual Checkboxes
- Click on "Email" checkbox under Reminders
- **Expected:**
  - ✅ Checkbox toggles (checked ↔ unchecked)
  - ✅ Summary updates immediately
  - ✅ Visual feedback on toggle

#### 3c. Use "Select All" Toggle
- In Reminders section, click "Select All" toggle
- **Expected:**
  - ✅ All three channels get selected
  - ✅ Summary updates to show all channels

- Click "Select All" again
- **Expected:**
  - ✅ All checkboxes deselect
  - ✅ Summary updates

#### 3d. Save Preferences
- Make some changes to checkboxes
- Click "Save Preferences" button
- **Expected:**
  - ✅ Button shows loading state ("Saving...")
  - ✅ Success message appears: "Notification preferences saved successfully!"
  - ✅ Message disappears after 3 seconds
  - ✅ Form remains populated with your choices

#### 3e. Verify Persistence
- Refresh the page (F5)
- Navigate back to Profile → Notification Preferences
- **Expected:**
  - ✅ Your previous preferences are still selected
  - ✅ Preferences loaded from backend

---

### 👥 STEP 4: Test Other Features

#### Patient List
1. Click "Patient List" in navbar
2. **Expected:**
   - ✅ Table with patient data
   - ✅ Search bar works (type names)
   - ✅ Filter options (category, status)
   - ✅ Sorting works (click column headers)
   - ✅ Pagination works (page numbers)
   - ✅ Click patient row to view details

#### Dashboards
1. Click dashboard link in navbar
2. Expected to see:
   - ✅ Dashboard layout with cards/widgets
   - ✅ Responsive design on mobile

---

## ✅ Verification Checklist

### Frontend Components
- [ ] Profile page loads
- [ ] NotificationPreferences component renders
- [ ] All checkboxes are clickable
- [ ] Select All toggle works
- [ ] Summary updates in real-time
- [ ] Save button works without errors

### API Integration
- [ ] Preferences can be saved (check browser Network tab)
- [ ] Preferences persist after refresh
- [ ] Error messages display if API fails

### UI/UX
- [ ] Responsive on mobile screen
- [ ] Animations smooth
- [ ] Colors match design system
- [ ] Loading states show
- [ ] Success/error messages clear

### Code Quality
- [ ] No console errors (press F12 → Console)
- [ ] No warnings in console
- [ ] Fast load times

---

## 🐛 Troubleshooting

### Problem: Notification Preferences section not visible
**Solution:** 
1. Make sure you're on the Profile page
2. Scroll down to bottom
3. Hard refresh (Ctrl+Shift+R)

### Problem: Checkboxes don't respond
**Solution:**
1. Check browser console (F12) for errors
2. Make sure JavaScript is enabled
3. Try clearing browser cache

### Problem: Save button doesn't work
**Solution:**
1. Check API is running (backend)
2. Check Network tab in DevTools for failed requests
3. Check backend URL in notificationService.js

### Problem: Preferences don't persist
**Solution:**
1. Check if backend is saving to database
2. Verify database connection
3. Check browser console for errors

---

## 🎯 What Each Feature Should Do

### Reminders Section
- **Email:** When enabled, receive appointment reminders via email
- **SMS:** When enabled, receive appointment reminders via text
- **In-App:** When enabled, see appointment reminders in dashboard

### Confirmations Section
- **Email:** When enabled, get booking confirmations via email
- **SMS:** When enabled, get booking confirmations via text
- **In-App:** When enabled, see confirmations in dashboard

---

## 📊 Testing Results

### Test Date: February 10, 2026
### Tested By: [Your Name]

| Test Case | Expected Result | Actual Result | Status |
|-----------|-----------------|---------------|--------|
| Component renders | Notification Preferences section visible | | ✅/❌ |
| Load preferences | Default/saved preferences display | | ✅/❌ |
| Toggle checkbox | Checkbox state changes | | ✅/❌ |
| Select All toggle | All channels toggle | | ✅/❌ |
| Summary updates | Summary text updates immediately | | ✅/❌ |
| Save preferences | Success message shows | | ✅/❌ |
| Persistence | Preferences load after refresh | | ✅/❌ |
| Error handling | Error message on API failure | | ✅/❌ |
| Responsive | Layout works on mobile | | ✅/❌ |
| Accessibility | Keyboard navigation works | | ✅/❌ |

---

## 🔍 Browser Developer Tools Check

1. Press **F12** to open Developer Tools
2. Click **Console** tab
3. **Expected:**
   - ✅ No red error messages
   - ✅ No warnings about missing dependencies
   - ✅ API calls show in Network tab

4. Click **Network** tab
5. Click "Save Preferences"
6. **Expected:**
   - ✅ HTTP request to `/api/users/:id/notification-preferences`
   - ✅ Response status 200 (success)

---

## 📸 Screenshots to Take

1. Profile page with Notification Preferences visible
2. All checkboxes checked (Reminders section)
3. All checkboxes checked (Confirmations section)
4. Success message after saving
5. Mobile view of the component

---

## 🎓 Learning Points

### How the Feature Works
1. **Load:** Component mounts → fetches user preferences from backend
2. **Display:** Shows checkboxes for each channel/type combination
3. **User Action:** User toggles checkboxes
4. **Save:** User clicks "Save Preferences" → API call to backend
5. **Persist:** Backend saves to database
6. **Verify:** User refreshes → preferences load from database

### Technologies Used
- React Hooks (useState, useEffect)
- REST API (fetch)
- JSON for preferences storage
- Async/await for API calls
- Error handling & loading states

---

## 📚 Related Documentation

For more details, see:
- NOTIFICATION_PREFERENCES_QUICK_START.md
- NOTIFICATION_PREFERENCES_GUIDE.md
- NOTIFICATION_INTEGRATION_EXAMPLES.js

---

## ✨ Summary

The Notification Preferences feature should:
1. ✅ Load when user opens Profile
2. ✅ Display checkboxes for channels and types
3. ✅ Allow toggling preferences
4. ✅ Save to backend when user clicks Save
5. ✅ Persist preferences after refresh
6. ✅ Show success/error messages
7. ✅ Handle all edge cases gracefully

**If all tests pass - Feature is READY FOR PRODUCTION!** 🚀
