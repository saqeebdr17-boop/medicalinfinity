# Usability Testing Guide - Healthcare Dashboard

A comprehensive guide for conducting usability testing sessions with team members role-playing as real users. This document helps identify confusing flows, unclear labels, error messages, and navigation issues.

---

## 📋 Testing Overview

**Goal:** Identify and fix usability issues in patient and doctor workflows  
**Duration:** 4-6 weeks (2-3 testing sprints)  
**Participants:** 8-12 team members (mix of technical and non-technical)  
**Budget:** Minimal (internal resources)

---

## 🎯 Testing Objectives

### Primary Goals
- ✅ Validate patient workflow (book appointment, view records, see alerts)
- ✅ Validate doctor workflow (view patients, prescribe, see metrics)
- ✅ Identify confusing UI elements and labels
- ✅ Test error recovery and helpful error messages
- ✅ Verify navigation clarity and intuitive menu structure
- ✅ Ensure form fields are clearly labeled
- ✅ Check if feedback messages are helpful

### Success Metrics
- Users can complete primary tasks without help
- Error messages are clear and actionable
- Navigation is intuitive (< 2 clicks to find common tasks)
- Labels are understood without hover/help text
- Users feel confident in the interface

---

## 👥 Participant Recruitment

### Role-Playing Personas

#### Patient Personas
1. **Alice (Tech-Savvy Patient)**
   - Age: 28, works in tech, uses apps daily
   - Tech comfort: High
   - Goals: Quick appointment booking, view health records
   - Pain points: Wants efficiency, no unnecessary steps

2. **Bob (Older Patient)**
   - Age: 65, limited tech experience, uses phone rarely
   - Tech comfort: Low
   - Goals: Find doctor info, understand test results
   - Pain points: Needs clear instructions, large buttons

3. **Carol (Busy Parent)**
   - Age: 42, works full-time, uses apps for work
   - Tech comfort: Medium
   - Goals: Quick check-ins, schedule appointments during lunch break
   - Pain points: Limited time, wants speed

#### Doctor Personas
1. **Dr. Smith (Experienced)**
   - Age: 50, uses EHR systems daily
   - Tech comfort: High
   - Goals: Quickly review patients, write prescriptions
   - Pain points: Wants efficiency, minimal clicks

2. **Dr. Jones (New to System)**
   - Age: 35, switching from another system
   - Tech comfort: Medium
   - Goals: Understand workflows, find patient info
   - Pain points: Different from previous system, needs guidance

3. **Dr. Brown (Resistant to Tech)**
   - Age: 62, prefers paper records, minimal system use
   - Tech comfort: Low
   - Goals: Mandatory system use, minimal interaction
   - Pain points: Slow to adopt, needs simple interface

#### Staff Personas
1. **Sarah (Receptionist)**
   - Role: Registers patients, schedules appointments
   - Goals: Quick patient registration, easy scheduling
   - Pain points: High volume, needs speed

2. **Tom (Administrator)**
   - Role: Manages staff and alerts, monitors system
   - Goals: Get dashboard insights, manage staff
   - Pain points: Needs clear analytics, fast alerts

---

## 🧪 Testing Session Structure

### Session Planning

**Duration:** 45-60 minutes per session  
**Setup:** 5 min | Tasks: 30-40 min | Debrief: 10-15 min

### Pre-Session Checklist
- [ ] Test environment set up (app running, test accounts ready)
- [ ] Scenario cards printed for participant
- [ ] Recording device ready (or take notes)
- [ ] Facilitator talking points prepared
- [ ] Backup tasks if participant finishes early
- [ ] Participant consent/NDA signed

### Session Recording
- Take notes on a paper form (see template below)
- Record observations about:
  - Where user gets stuck
  - How long tasks take
  - What they say about UI elements
  - Where they click/navigate
  - Frustration level

---

## 📋 Core Workflows to Test

### Patient Workflows

#### Task 1: Book an Appointment (8-10 minutes)
**Script:** "Imagine you're feeling sick and want to see a doctor. Book an appointment with any available doctor."

**Success Criteria:**
- [ ] Finds "Book Appointment" feature within 2 clicks
- [ ] Understands how to select a date
- [ ] Sees available doctors clearly
- [ ] Can choose doctor and time
- [ ] Gets confirmation message
- [ ] Doesn't get stuck on any step

**Usability Issues to Watch For:**
- Hidden "Book Appointment" button
- Confusing date picker
- Unclear doctor list (missing names, photos, specialties)
- Vague confirmation messages
- Too many form fields

---

#### Task 2: View Medical Records (5-7 minutes)
**Script:** "Find your medical records from the last 6 months."

**Success Criteria:**
- [ ] Locates medical records in < 2 clicks
- [ ] Can understand what each record contains
- [ ] Can see dates clearly
- [ ] Can download/open a record
- [ ] Navigation back to main area is clear

**Usability Issues to Watch For:**
- Medical records hard to find
- Unclear what each icon/label means
- Can't tell document types (lab, imaging, etc.)
- Printing/downloading unclear
- Can't get back to main menu easily

---

#### Task 3: Read Health Alert (3-5 minutes)
**Script:** "You received a health alert. Read it and understand what action to take."

**Success Criteria:**
- [ ] Alert location is obvious
- [ ] Alert message is clear
- [ ] User understands the severity
- [ ] Next steps are clear
- [ ] User knows how to contact doctor if needed

**Usability Issues to Watch For:**
- Alert buried in navigation
- Confusing alert messaging
- Unclear severity indicators
- No clear "next step" guidance
- Can't find contact info

---

#### Task 4: Update Profile (5 minutes)
**Script:** "Update your contact phone number in your profile."

**Success Criteria:**
- [ ] Finds profile settings in < 2 clicks
- [ ] Understands which field is phone number
- [ ] Can edit and save changes
- [ ] Gets confirmation message
- [ ] Changes are saved

**Usability Issues to Watch For:**
- Profile hard to access
- Unclear which field is which
- Confusing save/cancel buttons
- No confirmation of changes saved

---

### Doctor Workflows

#### Task 1: View Patient List (5 minutes)
**Script:** "Show me all the patients you need to see today."

**Success Criteria:**
- [ ] Patient list is on dashboard or < 2 clicks away
- [ ] Can see patient names clearly
- [ ] Can see appointment times
- [ ] Can sort or filter patients
- [ ] Can click to view patient details

**Usability Issues to Watch For:**
- Patient list not visible on dashboard
- Patient names too small
- Missing appointment times
- No way to filter or search
- Excessive scrolling

---

#### Task 2: Review Patient Health Metrics (5-7 minutes)
**Script:** "Review the health metrics for your first patient. Is anything concerning?"

**Success Criteria:**
- [ ] Metrics are clearly displayed
- [ ] Can understand what each metric means
- [ ] Concerning values are highlighted
- [ ] Can see trend over time
- [ ] Can add notes or prescriptions

**Usability Issues to Watch For:**
- Metrics are confusing or unlabeled
- No context (normal vs. abnormal ranges)
- Can't identify trends
- Color coding is confusing
- Hard to take next action

---

#### Task 3: Write a Prescription (7-10 minutes)
**Script:** "Write a prescription for Amlodipine 5mg for your patient."

**Success Criteria:**
- [ ] Prescription form is easy to find
- [ ] Can search/find the medication
- [ ] Can set dosage clearly
- [ ] Can specify frequency
- [ ] Form is intuitive and quick
- [ ] Can submit and get confirmation

**Usability Issues to Watch For:**
- Prescription button hard to find
- Drug search is slow or confusing
- Dosage options unclear
- Form has too many fields
- Can't submit or unclear how to submit

---

#### Task 4: Check Critical Alerts (3-5 minutes)
**Script:** "You have a critical alert about a patient. Find it and understand what to do."

**Success Criteria:**
- [ ] Alert is visible immediately
- [ ] Alert message is clear and actionable
- [ ] Severity is obvious
- [ ] Can quickly navigate to patient details
- [ ] Know how to acknowledge/dismiss alert

**Usability Issues to Watch For:**
- Critical alerts not prominent
- Message unclear or too technical
- Can't understand severity at a glance
- Hard to jump to patient details
- No way to acknowledge alert

---

## 📝 Observation Template

Use this template to record observations during each session:

```
USABILITY TESTING SESSION NOTES
================================

Participant: [Name/Role]
Date: [Date]
Duration: [Start - End Time]
Facilitator: [Name]

TASK 1: [Task Name]
  Time to complete: ___ minutes
  Stuck on any step? YES / NO
    If yes, where? _________________________________
  
  Participant quotes:
    - "[Quote about confusion]"
    - "[Quote about what worked]"
  
  Observations:
    - User clicked on: _____________________
    - User was confused about: ______________
    - User couldn't find: ____________________
  
  Issues identified:
    [ ] Label unclear
    [ ] Button hard to find
    [ ] Flow confusing
    [ ] Form too long
    [ ] Error message unclear
    [ ] Other: ___________________________

---

TASK 2: [Task Name]
  [Repeat above format]

---

OVERALL FEEDBACK
  Easiest part: ____________________________
  Hardest part: ____________________________
  Most confusing: __________________________
  What would help: __________________________
  Overall satisfaction: 1 2 3 4 5
  Would recommend app: YES / NO
  Comments: __________________________________
```

---

## 🐛 Common Usability Issues & Fixes

### 1. **Unclear Labels**
**Problem:** Users don't understand what a button or field does  
**Watch For:**
- Users hovering over buttons asking "what does this do?"
- Users clicking on wrong buttons
- Users skipping fields because they don't understand them

**Fixes:**
- Rename "Actions" → "Quick Actions"
- Rename "Manage" → "Edit Profile"
- Add helpful tooltips: `<span title="Save changes">💾</span>`
- Use icons + text together: `📋 View Medical Records`

### 2. **Hidden Features**
**Problem:** Users can't find important features  
**Watch For:**
- Users saying "I don't see a button for that"
- Users clicking in wrong places looking for feature
- Users asking facilitator "where is...?"

**Fixes:**
- Move feature to main dashboard
- Add to primary navigation
- Make button larger/more prominent
- Add help text: "Tip: Click [Feature] to..."

### 3. **Confusing Navigation**
**Problem:** Users get lost or can't get back  
**Watch For:**
- Users clicking back/reload button
- "I'm lost, how do I get back?"
- Too much scrolling to find something

**Fixes:**
- Add breadcrumb trail: Home > Patients > Details
- Clear "Back" button on detail pages
- Sticky navigation menu
- Reduce menu depth (3 levels max)

### 4. **Vague Error Messages**
**Problem:** Users don't know why an action failed  
**Watch For:**
- Red error text users don't understand
- Users attempting same action repeatedly
- Users getting frustrated at errors

**Fixes:**
- Change `"Error 422"` → `"Password must be at least 8 characters"`
- Add next steps: `"Didn't receive code? Resend or call support"`
- Use plain language, no jargon
- Suggest what to do: `"Try using a different payment method"`

### 5. **Too Many Form Fields**
**Problem:** Users get overwhelmed by form complexity  
**Watch For:**
- Users abandoning form halfway
- Users skipping fields
- "This form is too long"

**Fixes:**
- Split into steps: Profile > Contact > Preferences
- Make optional fields clearly marked "Optional"
- Hide advanced options under "More Options"
- Use smart defaults to reduce required fields

### 6. **Unclear Data/Metrics**
**Problem:** Users don't understand what numbers/charts mean  
**Watch For:**
- Users asking "what does this number mean?"
- Users guessing at whether value is good/bad
- Confusion about units (mg, %, etc.)

**Fixes:**
- Add context: `"Heart Rate: 72 bpm (Normal: 60-100)"`
- Use color coding: Green=Good, Yellow=Warning, Red=Alert
- Add simple descriptions: `"📊 Last 7 days"`
- Include trend indicators: `"↓ Down 5% this week"`

### 7. **Unclear Buttons/Actions**
**Problem:** Users don't know what will happen when they click  
**Watch For:**
- Users hesitating before clicking
- "Will this delete my data?"
- Users clicking undo/back frequently

**Fixes:**
- Be specific: `"Save Changes"` not just `"OK"`
- Color code actions: Danger=Red, Success=Green
- Add confirmation dialogs for destructive actions
- Show preview of what will happen

### 8. **Accessibility Issues**
**Problem:** Visual or motor impairments make interface unusable  
**Watch For:**
- Users can't see text (too small)
- Users need larger click targets
- Users using keyboard only
- Color-blind users confused by color-only indicators

**Fixes:**
- Ensure 4.5:1 color contrast ratio
- Make buttons at least 44×44 pixels
- Support keyboard navigation (Tab, Enter)
- Don't rely on color alone to convey info

---

## 📊 Analysis & Reporting

### After Each Session
1. Rate severity of each issue: Critical | High | Medium | Low
2. Note how many participants had same issue
3. Identify patterns across sessions
4. Group similar issues together

### After All Sessions (Sample Report)

```
USABILITY TESTING SUMMARY
==========================

Total Participants: 12
Sessions Completed: 12 (100%)

TOP 5 ISSUES FOUND
==================

1. [CRITICAL] - "Book Appointment" button hard to find
   Participants affected: 8/12 (67%)
   Impact: Core workflow broken for most users
   Fix: Move to top of patient dashboard
   
2. [HIGH] - Doctor names missing on patient card
   Participants affected: 10/12 (83%)
   Impact: Can't identify which doctor to select
   Fix: Add doctor names, photos, specialties
   
3. [HIGH] - Health alert messages too technical
   Participants affected: 6/12 (50%)
   Impact: Patients don't understand meaning
   Fix: Rewrite alerts in plain language
   
4. [MEDIUM] - Patient list needs filtering by status
   Participants affected: 7/12 (58%)
   Impact: Doctors waste time scrolling
   Fix: Add filter for "In Progress", "Completed"
   
5. [MEDIUM] - Error message "Code 422" unclear
   Participants affected: 3/12 (25%)
   Impact: Users don't know what went wrong
   Fix: Replace with: "Invalid password - must be 8+ chars"

WORKFLOW COMPLETION RATES
==========================

Patient Workflows:
  - Book Appointment: 75% (9/12) ✅ Acceptable
  - View Medical Records: 92% (11/12) ✅ Good
  - Read Health Alert: 67% (8/12) ⚠️ Needs work
  - Update Profile: 100% (12/12) ✅ Good

Doctor Workflows:
  - View Patient List: 83% (10/12) ✅ Good
  - Review Patient Metrics: 75% (9/12) ⚠️ Needs work
  - Write Prescription: 58% (7/12) ❌ Fix immediately
  - Check Critical Alerts: 92% (11/12) ✅ Good

RECOMMENDED ACTIONS
===================

Sprint 1 (Critical - Fix This Week):
  - [ ] Add doctor info to patient cards
  - [ ] Rewrite health alert messages
  - [ ] Make "Book Appointment" more visible

Sprint 2 (High - Fix This Sprint):
  - [ ] Simplify prescription form
  - [ ] Add filtering to doctor patient list
  - [ ] Add review metrics legend

Sprint 3 (Medium - Next Sprint):
  - [ ] Improve error messages globally
  - [ ] Add tooltips to unclear labels
  - [ ] Add help section

Next Testing Round:
  - Retest Book Appointment flow after fixes
  - Retest Prescription form with doctors
  - Validate new alert messaging with patients
```

---

## 🔄 Testing Schedule

### Week 1-2: Recruitment & Planning
- [ ] Select 8-12 participants
- [ ] Prepare testing environment
- [ ] Create scenario cards
- [ ] Set up recording/notes system

### Week 3-4: Round 1 Testing
- [ ] 6 sessions (mix of patient and doctor roles)
- [ ] Document issues
- [ ] Analyze findings

### Week 5: Fixes & Iteration
- [ ] Prioritize critical issues
- [ ] Implement top priority fixes
- [ ] Test changes internally

### Week 6: Round 2 Testing (Optional)
- [ ] 6 sessions with new participants
- [ ] Validate fixes work
- [ ] Check for new issues

---

## ✅ Testing Checklist

### Before Testing Starts
- [ ] Test accounts created for participants
- [ ] App is running and accessible
- [ ] Scenario cards printed
- [ ] Observation templates ready
- [ ] Recording device/note-taking setup
- [ ] Facilitator talking points prepared
- [ ] Backup testing tasks ready
- [ ] Participant compensation decided

### During Testing
- [ ] Participant comfortable and relaxed
- [ ] No facilitator leading/suggesting
- [ ] Observing natural behavior
- [ ] Taking detailed notes
- [ ] Asking clarifying questions
- [ ] Being encouraging/supportive

### After Testing
- [ ] Thank participant
- [ ] Notes are legible and clear
- [ ] Issues are documented with severity
- [ ] Quotes recorded for report
- [ ] Session notes filed

---

## 💬 Facilitator Guidelines

### Before You Start
1. **Create a comfortable environment**
   - Private, quiet room
   - Participant has water/coffee
   - Reassure them: "You're not being tested, the app is"

2. **Explain consent**
   - How data will be used
   - Can stop at any time
   - Honest feedback is valued

3. **Set expectations**
   - "I won't help unless you're completely stuck"
   - "Say what you're thinking out loud"
   - "There are no right or wrong answers"

### During the Session
**DO:**
- ✅ Say: "Tell me what you're thinking"
- ✅ Say: "What do you expect to happen if you click that?"
- ✅ Say: "Walk me through your thinking"
- ✅ Listen more than you talk
- ✅ Take notes on confusion/frustration
- ✅ Be encouraging: "Good question, that confuses many people"
- ✅ Note exact words participant uses

**DON'T:**
- ❌ Say: "Let me show you how to do it"
- ❌ Say: "That's not the right button" (let them discover)
- ❌ Ask leading questions: "Don't you want to...?"
- ❌ Interrupt their thinking process
- ❌ Judge their performance
- ❌ Defend design decisions

### After the Session
1. Ask open questions:
   - "What was your overall experience?"
   - "What was easiest?"
   - "What was hardest?"
   - "Would you use this app regularly?"

2. Thank them sincerely
3. Follow up on compensation if applicable

---

## 📞 Getting Help

### Questions About Sessions?
- Check the Facilitator Guidelines above
- Review past session notes for patterns
- Ask team about similar issues they've seen

### Need to Add a Test?
- Duplicate the task template
- Get approval from team lead
- Test with at least 3 participants before concluding

### Found a Bug?
- Document in session notes
- Take screenshot if possible
- Create issue in bug tracker
- Don't assume participants are wrong

---

## 📚 Resources

### Sample Participant Recruitment Email
```
Subject: We Need Your Help Testing Our Healthcare App!

Hi [Name],

We're testing our new healthcare dashboard and need 
your help! We're looking for volunteers to spend 
45 minutes trying out the app and giving feedback.

Benefits:
- Free lunch/coffee ☕
- Shape the future of our app! 🚀
- Help us create a better experience for patients/doctors

No technical skills needed - just honest feedback!

Interested? Email me with your preferred times.

Thanks!
[Your Name]
```

### Participant Consent Template
```
CONSENT FORM - Usability Testing

I agree to participate in a usability testing session 
for [App Name]. I understand that:

- Session will take about 45-60 minutes
- I will try tasks and provide feedback
- My feedback helps improve the app
- I can stop anytime without penalty
- My honest feedback is valued
- Data will be used internally only

Signature: _________________ Date: _______
```

---

## 🎯 Success Metrics

After implementing fixes from testing:

- [ ] Task completion rate improves 10-15%
- [ ] Error messages clearer (0 "where is..." questions)
- [ ] Navigation faster (< 2 clicks to main features)
- [ ] User satisfaction improves (4+ out of 5)
- [ ] No critical blockers remain
- [ ] New users can complete workflows

---

**Last Updated:** April 2026  
**Next Review:** After Round 2 Testing  
**Owner:** Product & UX Team

For questions or updates, contact the UX lead.
