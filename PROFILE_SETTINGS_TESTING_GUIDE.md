# Profile Settings - Complete Testing Guide

## 🧪 Manual Testing Instructions

### Before Starting
1. Clear browser cache and localStorage
2. Open developer tools (F12) → Console tab
3. Open Application tab → LocalStorage
4. Test on multiple browsers if possible

---

## 📋 Test Case 1: Image Upload

### Objective
Verify profile photo upload with preview and validation

### Steps
1. Navigate to `/profile` page
2. Click the **camera icon** on the profile card
3. Select an image from your computer
4. Verify image appears as preview
5. Verify image is saved to localStorage

### Expected Results
✅ Camera icon is clickable  
✅ File picker dialog opens  
✅ Image displays as circular preview  
✅ Image appears immediately after selection  
✅ Image is base64 encoded in localStorage  

### Example Image Formats to Test
- JPEG (e.g., photo.jpg) ✅
- PNG (e.g., icon.png) ✅
- GIF (e.g., animation.gif) ✅
- WebP (e.g., modern.webp) ✅
- BMP (e.g., bitmap.bmp) ❌ Should fail

### Test Data
```
File Size: 100KB
Dimensions: 200x200 pixels
Format: JPEG
```

---

## 📋 Test Case 2: Image Deletion

### Objective
Verify profile photo can be removed and defaults to avatar

### Steps
1. Upload an image (see Test Case 1)
2. Hover over the image preview
3. Click the **trash/delete icon** (red icon)
4. Verify image is removed
5. Verify default avatar reappears
6. Verify localStorage is updated

### Expected Results
✅ Delete icon appears on hover  
✅ Clicking delete removes the image  
✅ Default avatar displays immediately  
✅ localStorage is cleared for profileImage  
✅ Delete can be done multiple times  

### localStorage Verification
Before delete:
```json
{
  "profileImage": "data:image/jpeg;base64,/9j/4AAQSkZJ..."
}
```

After delete:
```json
{
  "profileImage": null
}
```

---

## 📋 Test Case 3: Profile Name Field

### Objective
Verify name validation and editing

### Steps
1. Navigate to `/profile`
2. **Test Valid Input**:
   - Enter "John Doe" (valid)
   - Wait 1 second
   - Verify "✅ Saved" message appears
   - Refresh page
   - Verify name persists

3. **Test Invalid Input**:
   - Clear name field
   - Type "J" (too short)
   - Verify error message: "Name must be at least 2 characters"
   - Type another character to make "Jo"
   - Verify error disappears

### Expected Results
✅ 1 character → Error message  
✅ 2+ characters → Valid (✅ checkmark)  
✅ "Saving..." appears for 1 second  
✅ "Saved ✅" message appears  
✅ Data persists after page refresh  
✅ Placeholder text: "Enter your full name"  

### Test Data
| Input | Expected | Result |
|-------|----------|--------|
| J | Invalid | ❌ Error |
| Jo | Valid | ✅ Saved |
| John Doe | Valid | ✅ Saved |
| A Very Long Name Here | Valid | ✅ Saved |

---

## 📋 Test Case 4: Email Field (Read-Only)

### Objective
Verify email field cannot be modified

### Steps
1. Navigate to `/profile`
2. Click on email field
3. Try to type in email field
4. Verify field is disabled
5. Verify text cannot be selected
6. Verify no cursor appears

### Expected Results
✅ Email field appears disabled (grayed out)  
✅ Cannot click in field  
✅ Cannot type in field  
✅ Cannot copy text  
✅ Tooltip says: "Cannot be changed"  
✅ Field displays user's actual email  

### Test Data
Expected email in field: `user@example.com` or from login context

---

## 📋 Test Case 5: Phone Number Formatting

### Objective
Verify phone number auto-formats to India format (+91 XXXX XXXX XX)

### Steps
1. Navigate to `/profile`
2. Click phone field (currently has "+91 XXXX XXXX XX")
3. Clear the field
4. **Test 1**: Type `9876543210`
   - Verify formats as: `+91 9876 543210`
5. **Test 2**: Type `+919876543210`
   - Verify formats as: `+91 9876 543210`
6. **Test 3**: Type `+91 9876 5432 10`
   - Verify stays as: `+91 9876 543210`

### Expected Results
✅ Formats to: `+91 XXXX XXXX XX`  
✅ Auto-adds +91 if not present  
✅ Auto-removes extra spaces  
✅ Limits to 10 digits  
✅ Shows green checkmark when valid  
✅ Shows error when invalid  

### Validation Test Cases
| Input | Status | Display |
|-------|--------|---------|
| 987654321 | Invalid ❌ | "Phone number must be exactly 10 digits" |
| 9876543210 | Valid ✅ | "+91 9876 543210" |
| 98765432101 | Invalid ❌ | "Phone number must be exactly 10 digits" |
| +91 9876 543210 | Valid ✅ | "+91 9876 543210" |
| 9876 543210 | Valid ✅ | "+91 9876 543210" |
| 9876543210a | Invalid ❌ | Non-numeric characters |

### Format Pattern Breakdown
```
+91          = Country code (fixed)
9876         = First 4 digits
543210       = Last 6 digits
SPACES       = Between groups

Full Format: +91 9876 543210
```

---

## 📋 Test Case 6: Auto-Save Functionality

### Objective
Verify changes save automatically after 1 second

### Steps
1. Navigate to `/profile`
2. Edit the **name field** to "Test User"
3. **Observe 3 stages**:
   - Stage 1 (immediately): Field updates
   - Stage 2 (after 1s): "⏳ Saving..." appears
   - Stage 3 (after 1.5s): "✅ Saved" appears
4. Continue editing
5. Wait 1 second
6. Verify "Saved" message appears
7. Refresh page (`F5`)
8. Verify changes persist

### Expected Results
✅ "Saving..." appears immediately after stop typing  
✅ "Saved" appears after 1 second  
✅ Multiple saves work correctly  
✅ Data persists after page refresh  
✅ Status indicators work smoothly  

### Timing Verification
```
Time 0.0s: User stops typing
Time 1.0s: "⏳ Saving..." appears
Time 1.5s: "✅ Saved" appears
Time 2.0s: Message fades out
```

---

## 📋 Test Case 7: Simultaneous Field Edits

### Objective
Verify auto-save works when editing multiple fields

### Steps
1. Navigate to `/profile`
2. Edit **name field** → "John"
3. Without waiting, edit **phone field** → clear and type new number
4. Stop typing
5. Wait 1 second
6. Verify both fields show "✅ Saved"
7. Refresh page
8. Verify both changes persisted

### Expected Results
✅ Last edit triggers auto-save  
✅ All unsaved changes are saved  
✅ No data loss  
✅ Single "Saved" message (not multiple)  
✅ Both fields persist after refresh  

---

## 📋 Test Case 8: Error Handling

### Objective
Verify error messages display correctly

### Steps
1. Navigate to `/profile`
2. **Test Name Validation**:
   - Clear name field
   - Verify error appears: "Name must be at least 2 characters"
   - Type "J"
   - Verify error still shows
   - Type "o" to make "Jo"
   - Verify error disappears

3. **Test Phone Validation**:
   - Clear phone field
   - Type "1234567" (7 digits)
   - Verify error appears: "Phone number must be exactly 10 digits"
   - Complete to 10 digits
   - Verify error disappears

### Expected Results
✅ Error messages appear in red  
✅ Error messages are specific ("must be at least... 2 characters")  
✅ Field border turns red when invalid  
✅ Errors disappear when corrected  
✅ Save is prevented when invalid  

### Error Message Examples
```
❌ Name is too short
"Name must be at least 2 characters"

❌ Phone number invalid
"Phone number must be exactly 10 digits"

❌ Email format invalid
"Please enter a valid email address"

❌ File size too large
"File size must be less than 5MB"
```

---

## 📋 Test Case 9: LocalStorage Persistence

### Objective
Verify data persists in browser localStorage

### Steps
1. Navigate to `/profile`
2. Edit all fields:
   - Name: "Jane Doe"
   - Phone: Set valid phone
   - Image: Upload image
3. **Check localStorage**:
   - Open DevTools (F12)
   - Application → LocalStorage → (your domain)
   - Find key `userProfile`
4. Copy the value and verify structure
5. Close tab/window completely
6. Reopen site
7. Verify all changes persist

### Expected localStorage Structure
```json
{
  "userProfile": "{\"name\":\"Jane Doe\",\"email\":\"user@example.com\",\"phone\":\"+91 9876 543210\",\"profileImage\":\"data:image/jpeg;base64,...\"}"
}
```

### Verification Steps
1. ✅ Key exists: `userProfile`
2. ✅ Value is valid JSON
3. ✅ Contains all 4 fields: name, email, phone, profileImage
4. ✅ profileImage starts with: `data:image/`
5. ✅ Data matches what you entered

---

## 📋 Test Case 10: Responsive Design

### Objective
Verify UI works on all screen sizes

### Steps
1. Navigate to `/profile`
2. **Test Mobile (370px)**:
   - Profile should be full-width
   - Image on top
   - Form below
   - Single column layout

3. **Test Tablet (768px)**:
   - Two-column layout
   - Image on left
   - Form on right

4. **Test Desktop (1024px+)**:
   - Three-column layout
   - Profile card (sticky) on left
   - Form in middle
   - Profile demo on right

### Expected Results
✅ Mobile: Single column, stacked  
✅ Tablet: Two columns  
✅ Desktop: Three columns  
✅ All fields accessible at all sizes  
✅ No horizontal scrolling on mobile  
✅ Touch-friendly buttons on mobile  

### Breakpoints
```
Mobile:  < 640px  → grid-cols-1
Tablet:  640-1024px → lg:col-span-1 & lg:col-span-2
Desktop: > 1024px   → Three columns
```

---

## 📋 Test Case 11: Image Upload Validation

### Objective
Verify image validation rules

### Steps
1. Navigate to `/profile`
2. Test **file size limit (5MB)**:
   - Create an image > 5MB
   - Try to upload
   - Verify error: "File size must be less than 5MB"

3. Test **file format**:
   - Try BMP file → error
   - Try TXT file → error
   - Try JPG file → works ✅
   - Try PNG file → works ✅

### Expected Results
✅ JPG files: Accept  
✅ PNG files: Accept  
✅ GIF files: Accept  
✅ WebP files: Accept  
✅ Other formats: Reject  
✅ > 5MB files: Reject  
✅ < 5MB files: Accept  

### Test Files
| Format | Size | Result |
|--------|------|--------|
| test.jpg | 100KB | ✅ Accept |
| test.png | 500KB | ✅ Accept |
| test.gif | 1MB | ✅ Accept |
| test.webp | 2MB | ✅ Accept |
| test.bmp | 100KB | ❌ Reject |
| test.txt | 1KB | ❌ Reject |

---

## 📋 Test Case 12: Browser Console Checks

### Objective
Verify no console errors

### Steps
1. Open DevTools (F12)
2. Go to **Console** tab
3. Navigate to `/profile`
4. Edit all fields
5. Upload image
6. Refresh page
7. **Check for**:
   - No red error messages
   - No warnings about missing props
   - No deprecation warnings

### Expected Results
✅ No `Cannot find module` errors  
✅ No `undefined is not a function` errors  
✅ No `PropTypes` warnings  
✅ No React `useEffect` warnings  
✅ localStorage operations logged (optional)  

### Common Errors to Watch For
```
❌ "Cannot read property 'updateProfile' of undefined"
→ ProfileContext not provided

❌ "Cannot find module '../utils/profileValidation'"
→ Import path incorrect

❌ "useProfile must be called inside ProfileProvider"
→ Context provider missing

❌ "Uncaught TypeError: file.split is not a function"
→ File input handling error
```

---

## 📋 Test Case 13: Profile Demo Component

### Objective
Verify ProfileDemo displays saved data correctly

### Steps
1. Navigate to `/profile`
2. Edit all fields in the form
3. Wait for "✅ Saved" message
4. Scroll down to **ProfileDemo** section
5. Verify it displays:
   - Your name
   - Your email
   - Your phone (in format)
   - "Profile data is being retrieved from useProfile() hook"

### Expected Results
✅ Demo section shows all your edits  
✅ Data updates immediately after save  
✅ Phone shows in correct format  
✅ Email shows correctly (read-only)  
✅ Refresh persists in demo too  

---

## 📋 Test Case 14: Cross-Browser Testing

### Objective
Verify functionality works on multiple browsers

### Test on:
- [ ] **Chrome** (Latest)
- [ ] **Firefox** (Latest)
- [ ] **Safari** (Latest)
- [ ] **Edge** (Latest)

### For Each Browser:
1. Upload image → Works?
2. Format phone number → Works?
3. Auto-save → Works?
4. localStorage → Works?
5. No errors in console?

### Expected Results in All Browsers
✅ Image upload works  
✅ Phone formatting works  
✅ Auto-save works  
✅ Data persists  
✅ No errors in console  

---

## 📋 Test Case 15: Default Data

### Objective
Verify application loads with correct default data

### Steps
1. Clear localStorage manually
2. Refresh `/profile` page
3. Verify shows default values:
   - Name: (from context mock data)
   - Email: (from context mock data)
   - Phone: "+91 9876 5432 10"
   - Image: Default avatar

### Expected Default Values
```javascript
{
  name: "John Doe",           // Mock user name
  email: "john@example.com",  // Mock user email
  phone: "+91 9876 5432 10",  // Pre-formatted
  profileImage: null          // Shows default avatar
}
```

### Verification
✅ Default values load correctly  
✅ Default avatar displays  
✅ Email shows as read-only  
✅ Phone shows in correct format  

---

## 🔧 Troubleshooting During Tests

### Issue: Image not uploading
**Solution**:
1. Check browser console for errors
2. Verify file format (JPG/PNG/GIF/WebP)
3. Verify file size < 5MB
4. Try refreshing page

### Issue: Phone format not working
**Solution**:
1. Clear field completely
2. Type exactly 10 digits
3. System should auto-format as you type

### Issue: Auto-save not working
**Solution**:
1. Check if saveStatus shows "Saving..."
2. Wait 1 second after typing
3. Check localStorage in DevTools
4. Verify no console errors

### Issue: Data not persisting
**Solution**:
1. Verify localStorage is enabled
2. Check Application tab → LocalStorage
3. Look for key: `userProfile`
4. Try clearing and re-entering data

---

## 📊 Test Summary Checklist

After completing all tests, mark completion:

- [ ] Test Case 1: Image Upload ✅
- [ ] Test Case 2: Image Deletion ✅
- [ ] Test Case 3: Profile Name Field ✅
- [ ] Test Case 4: Email Field (Read-Only) ✅
- [ ] Test Case 5: Phone Number Formatting ✅
- [ ] Test Case 6: Auto-Save Functionality ✅
- [ ] Test Case 7: Simultaneous Field Edits ✅
- [ ] Test Case 8: Error Handling ✅
- [ ] Test Case 9: LocalStorage Persistence ✅
- [ ] Test Case 10: Responsive Design ✅
- [ ] Test Case 11: Image Upload Validation ✅
- [ ] Test Case 12: Browser Console Checks ✅
- [ ] Test Case 13: Profile Demo Component ✅
- [ ] Test Case 14: Cross-Browser Testing ✅
- [ ] Test Case 15: Default Data ✅

---

## 📝 Test Results Template

```
Test Date: ___________
Tester Name: ___________
Browser: ___________
OS: ___________

Test Case 1 (Image Upload): PASS / FAIL
Notes: _____________________

Test Case 2 (Image Deletion): PASS / FAIL
Notes: _____________________

... (repeat for all 15 cases)

Overall Result: PASS / FAIL
Issues Found: _____________________
```

---

**Version**: 1.0.0  
**Last Updated**: April 2024  
**Status**: Ready for Testing ✅
