# Patient List Implementation Guide

## Quick Start

The Patient List component is fully functional and ready to use. It provides a complete patient management interface with search, filtering, sorting, and editing capabilities.

### Access the Component
```javascript
import PatientList from './components/PatientList';

// Use in your router
<Route path="/patient-list" element={<ProtectedRoute><PatientList /></ProtectedRoute>} />
```

---

## State Management

### Main States

```javascript
const [searchTerm, setSearchTerm] = useState('');           // Search query
const [selectedPatient, setSelectedPatient] = useState(null); // Modal patient
const [isEditMode, setIsEditMode] = useState(false);         // Modal mode
const [currentPage, setCurrentPage] = useState(1);           // Pagination
const [filterCategory, setFilterCategory] = useState('All');  // Category filter
const [filterStatus, setFilterStatus] = useState('All');      // Status filter
const [sortField, setSortField] = useState('name');          // Sort field
const [sortDirection, setSortDirection] = useState('asc');    // Sort direction
```

### Patient Data Structure

```javascript
{
  id: 'P001',                          // Unique patient ID
  name: 'John Doe',                    // Full name
  email: 'john@example.com',           // Email address
  phone: '123-456-7890',               // Phone number
  dob: '1985-03-15',                   // Date of birth (YYYY-MM-DD)
  gender: 'Male',                      // Gender (Male/Female/Other)
  category: 'General',                 // Category (General/Emergency/Pediatric/Elderly/Chronic)
  status: 'Active',                    // Status (Active/Inactive)
  address: '123 Main St, City',        // Full address
  bloodType: 'O+',                     // Blood type
  allergies: 'Penicillin',             // Known allergies
  dateAdmitted: '2024-01-10'           // Admission date (YYYY-MM-DD)
}
```

---

## Core Functions & Hooks

### useMemorizedFilterSort
Efficiently filters and sorts patient data:

```javascript
const filteredPatients = useMemo(() => {
  let filtered = patients.filter(patient => {
    const matchesSearch = /* multi-field search */;
    const matchesCategory = /* category filter */;
    const matchesStatus = /* status filter */;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Apply sorting
  filtered.sort((a, b) => {
    // Compare based on sortField and sortDirection
  });

  return filtered;
}, [searchTerm, filterCategory, filterStatus, patients, sortField, sortDirection]);
```

### handleSort(field)
Toggles sort direction when column header clicked:

```javascript
const handleSort = (field) => {
  if (sortField === field) {
    // Same field: toggle direction
    setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
  } else {
    // New field: set to ascending
    setSortField(field);
    setSortDirection('asc');
  }
};
```

### resetFilters()
Clears all search, filters, and sort, resets to page 1:

```javascript
const resetFilters = () => {
  setSearchTerm('');
  setFilterCategory('All');
  setFilterStatus('All');
  setCurrentPage(1);
  setSortField('name');
  setSortDirection('asc');
};
```

---

## Component Structure

### PatientList (Main Component)
- Manages all state
- Renders statistics dashboard
- Renders search/filter section
- Renders data table with pagination
- Renders modals for detail view and editing

### PatientDetailView
Renders read-only patient details:
- Personal information (name, DOB, age, gender, blood type)
- Contact & address information
- Medical information (category, status, allergies, admission date)
- Action buttons (Edit if permitted)

```javascript
function PatientDetailView({ patient, canEdit, onEdit }) {
  // Renders detail sections with formatted data
  // Shows Edit button only if canEdit is true
}
```

### EditPatientForm
Renders editable form for patient information:
- Organized into form sections with icons
- Input validation
- Error display
- Submit/Cancel handling

```javascript
function EditPatientForm({ patient, onClose }) {
  // Form state management
  // Validation logic
  // Submit handler
}
```

---

## Features & How They Work

### Search Functionality
Searches across 4 fields simultaneously (case-insensitive):
- Patient Name
- Email Address
- Phone Number
- Patient ID

```javascript
const matchesSearch = 
  patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
  patient.phone.includes(searchTerm) ||
  patient.id.toLowerCase().includes(searchTerm.toLowerCase());
```

### Category Filtering
Available categories:
- General
- Emergency
- Pediatric
- Elderly Care
- Chronic Disease
- All (default)

### Status Filtering
- Active
- Inactive
- All (default)

### Sorting
Sortable columns:
- Patient ID
- Full Name
- Category
- Status

Sort is bidirectional (ascending/descending) with visual indicators.

### Pagination
- 10 items per page (configurable via `itemsPerPage`)
- Smart page number display
- Dynamic result counter
- Previous/Next buttons with disabled states

```javascript
const itemsPerPage = 10;
const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const paginatedPatients = filteredPatients.slice(startIndex, startIndex + itemsPerPage);
```

### Form Validation
Validates on submit:
- Required fields: name, email, phone, dob, gender, blood type
- Email format: Uses regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Error clearing: Errors clear when user starts typing

```javascript
const validateForm = () => {
  const newErrors = {};
  
  if (!formData.name.trim()) newErrors.name = 'Name is required';
  if (!formData.email.trim()) newErrors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) 
    newErrors.email = 'Invalid email format';
  
  return newErrors;
};
```

---

## Role-Based Access Control

Controlled by user role from session storage:

```javascript
const userInfo = JSON.parse(sessionStorage.getItem('user') || '{}');
const userRole = userInfo.role;
const canEdit = ['admin', 'staff'].includes(userRole?.toLowerCase());
```

**Edit Access:**
- Admin: ✅ Can edit
- Staff: ✅ Can edit
- Doctor: ❌ Cannot edit
- Patient: ❌ Cannot access list

---

## Styling System

### Tailwind CSS Classes

**Primary Accent (Cyan):**
```
Text: text-cyan-300, text-cyan-400
Background: bg-cyan-900/40, from-cyan-500 to-cyan-600
Border: border-cyan-600/40
```

**Status Colors:**
- Active: `bg-green-900/40 text-green-300 border-green-600/40`
- Inactive: `bg-amber-900/40 text-amber-300 border-amber-600/40`

**Buttons:**
- Primary: `from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700`
- Success: `from-green-500 to-green-600 hover:from-green-600 hover:to-green-700`
- Secondary: `bg-slate-700 hover:bg-slate-600`

**Cards/Sections:**
- `from-slate-700/60 to-slate-700/40` with `hover:border-slate-500`
- `bg-slate-700/30` for inner cards

---

## Form Field Configuration

### Field Mapping
```javascript
const fieldLabels = {
  name: 'Full Name',
  email: 'Email Address',
  phone: 'Phone Number',
  dob: 'Date of Birth',
  gender: 'Gender',
  address: 'Address',
  bloodType: 'Blood Type',
  category: 'Patient Category',
  status: 'Patient Status',
  allergies: 'Allergies',
  notes: 'Medical Notes'
};
```

### Form Sections
```javascript
const formSections = [
  {
    title: 'Personal Information',
    icon: 'M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z',
    fields: ['name', 'dob', 'gender', 'bloodType']
  },
  {
    title: 'Contact Information',
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    fields: ['email', 'phone', 'address']
  },
  {
    title: 'Medical Information',
    icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.452a1 1 0 00-.936.219l-5.06 5.061a1 1 0 11-1.414-1.414l5.061-5.06a1 1 0 00.219-.936l-.452-2.387a2 2 0 00-.547-1.022L10.5 1.5H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-5.5l-2.572 2.928z',
    fields: ['category', 'status', 'allergies']
  }
];
```

---

## Key Implementation Details

### SortIcon Component
Displays sort direction icon:
```javascript
const SortIcon = ({ field }) => {
  if (sortField !== field) 
    return <svg className="w-4 h-4 opacity-30">/* dual arrow */</svg>;
  return sortDirection === 'asc' ? 
    <svg className="w-4 h-4">/* up arrow */</svg> :
    <svg className="w-4 h-4">/* down arrow */</svg>;
};
```

### Date Formatting
```javascript
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};
```

### Age Calculation
```javascript
const calculateAge = (dob) => {
  const today = new Date();
  const birthDate = new Date(dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};
```

---

## Integration Points

### Session Storage
Expects user object in sessionStorage with `role` property:
```javascript
sessionStorage.setItem('user', JSON.stringify({
  role: 'admin', // or 'staff', 'doctor', 'patient'
  // ... other user data
}));
```

### Navigation
Uses React Router's `useNavigate`:
```javascript
const navigate = useNavigate();

const handleLogout = () => {
  sessionStorage.removeItem('user');
  navigate('/');
};
```

### Dependencies
- React 18+ (hooks)
- React Router v6+ (for routing)
- Tailwind CSS (for styling)

---

## Customization Guide

### Change Items Per Page
```javascript
const itemsPerPage = 25; // Change from 10 to 25
```

### Add Categories
Edit the patient data and filter dropdown:
```javascript
// In patient data
category: 'Custom Category'

// In filter dropdown
<option value="Custom Category">Custom Category</option>
```

### Modify Colors
Update Tailwind classes throughout:
```javascript
// Change primary from cyan to blue
className="from-blue-500 to-blue-600 hover:from-blue-600"
```

### Add Form Fields
1. Add to patient data structure
2. Add to formData state
3. Add to fieldLabels
4. Add to form section
5. Add renderField case
6. Add validation rule

---

## Performance Considerations

### Current Optimizations
- useMemo for filter/sort logic
- Pagination limits rendered rows to 10
- Event delegation for table interactions
- Conditional rendering for role-based features

### Potential Improvements
- Virtual scrolling for large datasets (100+)
- Debounce search input (though 50ms+ is acceptable)
- Lazy load patient data from API
- Memoize components with React.memo
- Add pagination size selector

---

## Testing Checklist

- [ ] Search across all 4 fields
- [ ] Search is case-insensitive
- [ ] Filter by category works
- [ ] Filter by status works
- [ ] Filters combine correctly
- [ ] Sort by each column works
- [ ] Sort direction toggles correctly
- [ ] Pagination displays correctly
- [ ] Pagination buttons work
- [ ] Reset filters clears everything
- [ ] Modal opens with View button
- [ ] Modal closes with X button
- [ ] Edit mode shows form
- [ ] Form validation works
- [ ] Form submission succeeds
- [ ] Edit permission based on role
- [ ] Responsive design works on mobile
- [ ] All animations are smooth
- [ ] No console errors

---

## API Integration (Future)

When connecting to a real API:

```javascript
// Replace useState with API call
const [patients, setPatients] = useState([]);

useEffect(() => {
  fetchPatients();
}, []);

const fetchPatients = async () => {
  try {
    const response = await fetch('/api/patients');
    const data = await response.json();
    setPatients(data);
  } catch (error) {
    console.error('Error fetching patients:', error);
  }
};

// In edit form:
const handleSubmit = async (e) => {
  e.preventDefault();
  const newErrors = validateForm();
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  setIsSubmitting(true);
  try {
    const response = await fetch(`/api/patients/${formData.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      alert('Patient updated successfully!');
      onClose();
      // Refresh patient list
    }
  } catch (error) {
    alert('Error updating patient: ' + error.message);
  } finally {
    setIsSubmitting(false);
  }
};
```

---

## Troubleshooting

### Search not working
- Check if search term is being set correctly
- Verify patient data structure matches filtering logic
- Check browser console for errors

### Sort not working
- Verify sortField and sortDirection state updates
- Check if data is being sorted after filtering
- Look for errors in sort comparison logic

### Form validation failing
- Verify regex patterns match expected formats
- Check if required fields are properly defined
- Ensure field names match formData keys

### Styling issues
- Verify Tailwind CSS is properly configured
- Check if color classes are correctly spelled
- Ensure responsive breakpoints match design

---

## Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)

---

## Support

For questions or issues, refer to:
1. PATIENT_LIST_FEATURES.md - Feature documentation
2. PATIENT_LIST_IMPROVEMENTS.md - Enhancement details
3. PATIENT_LIST_VISUAL_GUIDE.md - UI/UX guide
