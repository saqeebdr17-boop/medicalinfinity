# Healthcare Management System UI

A modern, responsive healthcare management system built with React and Tailwind CSS. Features role-based dashboards, patient management, and profile settings.

## Project Structure

```
healthcare-ui/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.jsx              # Login page with role selection
│   │   ├── Navbar.jsx             # Navigation bar component
│   │   ├── AdminDashboard.jsx     # Admin dashboard
│   │   ├── DoctorDashboard.jsx    # Doctor dashboard
│   │   ├── StaffDashboard.jsx     # Staff dashboard
│   │   ├── PatientDashboard.jsx   # Patient dashboard
│   │   ├── Profile.jsx            # User profile & settings
│   │   └── PatientList.jsx        # Patient management with edit modal
│   ├── App.jsx                    # Main app with routing
│   ├── index.js                   # Entry point
│   └── index.css                  # Global styles with Tailwind
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Features

### 1. Login Page
- Username, password, and role-based authentication
- Four user roles: Admin, Doctor, Staff, Patient
- Demo credentials provided
- Responsive design for mobile and tablet

### 2. Role-Based Dashboards
- **Admin Dashboard**: System overview with user management
- **Doctor Dashboard**: Patient management and consultations
- **Staff Dashboard**: Patient records and appointments
- **Patient Dashboard**: Personal health and appointments

### 3. Patient Management
- Responsive data table with search functionality
- Pagination for patient lists
- Edit patient modal with category selection
- Category options: General, Emergency, Pediatric, Elderly Care, Chronic Disease
- View, Edit, Delete actions

### 4. Profile Management
- Update personal information (name, email, phone)
- Notification preferences (Email, SMS, Both)
- Change password functionality
- Success notifications

### 5. Responsive Design
- Mobile-first approach
- Tablet responsiveness
- Desktop optimization
- Smooth transitions and hover effects

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm build
   ```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite

## Demo Credentials

```
Admin:    admin / 123
Doctor:   doctor / 123
Staff:    staff / 123
Patient:  patient / 123
```

## Technologies Used

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - Vendor prefix handling

## Key Components

### Login Component
- Form validation
- Role-based routing
- Session storage for user data

### Navbar Component
- Responsive navigation
- User info display
- Logout functionality

### Dashboard Components
- Quick stats cards
- Activity feeds
- Quick action buttons
- Role-specific widgets

### Patient List Component
- Search and filter
- Pagination
- Edit modal with form
- Category selection dropdown
- Patient status indicators

### Profile Component
- Personal information form
- Password change form
- Notification preferences
- Success notifications

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## Color Scheme

- Primary: Blue (#667eea)
- Secondary: Purple (#764ba2)
- Success: Green (#10b981)
- Warning: Yellow (#f59e0b)
- Danger: Red (#ef4444)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration
- Real-time notifications
- Advanced reporting
- Appointment scheduling
- Medical records management
- Prescription management
- Video consultations

## License

This project is open source and available under the MIT License.

## Support

For support, please contact the development team or create an issue in the repository.
