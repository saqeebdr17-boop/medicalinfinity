# 🔌 Notification System - API Integration Guide

## 📋 Overview

This guide explains how to integrate your notification system with a real backend API when you're ready to move from mock data to live notifications.

---

## 🎯 Current State vs. Future State

### Current (Mock Data)
```
Notifications stored in mockNotifications.js
├── Static array of 8 notifications
├── Local state management
├── No persistence
└── No real-time updates
```

### Future (API Integration)
```
Notifications from Backend API
├── Dynamic notifications from database
├── Server-side state management
├── Persistent data storage
├── Real-time WebSocket updates
└── User-specific notifications
```

---

## 🔄 Migration Path

### Step 1: Prepare Component for API (EASY)
The current structure is already API-ready! Just update NotificationBell.jsx

### Step 2: Create API Service Layer
Add a new service file to handle API calls

### Step 3: Update State Management
Replace mock data with API calls

### Step 4: Add Real-Time Features
Implement WebSocket for live updates

---

## 📝 Implementation Examples

### Step 1: Create API Service File

**Create**: `src/services/notificationService.js`

```javascript
// src/services/notificationService.js

// Base API URL - Change to your backend
const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const notificationService = {
  // Fetch all notifications for current user
  async getNotifications() {
    try {
      const response = await fetch(`${API_BASE}/notifications`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to fetch notifications');
      return await response.json();
    } catch (error) {
      console.error('Fetch notifications error:', error);
      throw error;
    }
  },

  // Mark single notification as read
  async markAsRead(notificationId) {
    try {
      const response = await fetch(`${API_BASE}/notifications/${notificationId}/read`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to mark as read');
      return await response.json();
    } catch (error) {
      console.error('Mark as read error:', error);
      throw error;
    }
  },

  // Mark all notifications as read
  async markAllAsRead() {
    try {
      const response = await fetch(`${API_BASE}/notifications/all/read`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to mark all as read');
      return await response.json();
    } catch (error) {
      console.error('Mark all as read error:', error);
      throw error;
    }
  },

  // Delete notification
  async deleteNotification(notificationId) {
    try {
      const response = await fetch(`${API_BASE}/notifications/${notificationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to delete notification');
      return await response.json();
    } catch (error) {
      console.error('Delete notification error:', error);
      throw error;
    }
  },

  // Get unread count
  async getUnreadCount() {
    try {
      const response = await fetch(`${API_BASE}/notifications/unread/count`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to fetch unread count');
      return await response.json();
    } catch (error) {
      console.error('Fetch unread count error:', error);
      throw error;
    }
  }
};

// Helper function to get auth token
function getAuthToken() {
  return sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
}
```

---

### Step 2: Update NotificationBell Component

**Replace**: `src/components/NotificationBell.jsx`

```javascript
import React, { useState, useRef, useEffect } from 'react';
import NotificationDropdown from './NotificationDropdown';
import { notificationService } from '../services/notificationService'; // NEW
import { mockNotifications } from '../data/mockNotifications'; // Keep as fallback

export default function NotificationBell() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);

  // Fetch notifications on mount and set up polling
  useEffect(() => {
    fetchNotifications();
    
    // Poll for new notifications every 30 seconds
    const pollInterval = setInterval(fetchNotifications, 30000);
    
    return () => clearInterval(pollInterval);
  }, []);

  // Fetch notifications from API or mock data
  const fetchNotifications = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Try to fetch from API, fall back to mock data
      try {
        const data = await notificationService.getNotifications();
        setNotifications(data.notifications || mockNotifications);
      } catch (apiError) {
        // Fall back to mock data if API unavailable
        console.warn('API unavailable, using mock data:', apiError);
        setNotifications(mockNotifications);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching notifications:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleNotificationClick = async (notificationId) => {
    try {
      // Update locally first
      setNotifications(notifications.map(n => 
        n.id === notificationId ? { ...n, isRead: true } : n
      ));
      
      // Then sync with API
      try {
        await notificationService.markAsRead(notificationId);
      } catch (apiError) {
        console.error('Failed to sync with API:', apiError);
        // Local state already updated, so continue
      }
    } catch (err) {
      console.error('Error marking notification as read:', err);
    }
  };

  const handleMarkAllAsRead = async (e) => {
    e.stopPropagation();
    
    try {
      // Update locally first
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      
      // Then sync with API
      try {
        await notificationService.markAllAsRead();
      } catch (apiError) {
        console.error('Failed to sync with API:', apiError);
        // Local state already updated, so continue
      }
    } catch (err) {
      console.error('Error marking all as read:', err);
    }
  };

  // Click outside detection
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Icon Button */}
      <button
        onClick={toggleDropdown}
        className="relative p-2 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-colors"
        aria-label="Open notifications"
      >
        {/* Bell Icon SVG */}
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>

        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <span className="absolute top-0 right-0 h-2 w-2 bg-blue-500 rounded-full animate-pulse"></span>
        )}
      </button>

      {/* Error Message */}
      {error && (
        <div className="absolute top-12 right-0 bg-red-900 text-red-100 text-sm rounded p-2 w-48">
          Error: {error}
        </div>
      )}

      {/* Dropdown Panel */}
      <NotificationDropdown
        notifications={notifications}
        unreadCount={unreadCount}
        onNotificationClick={handleNotificationClick}
        onMarkAllAsRead={handleMarkAllAsRead}
        isOpen={isDropdownOpen}
        isLoading={isLoading}
      />
    </div>
  );
}
```

---

### Step 3: Backend API Endpoints Required

Your backend should provide these endpoints:

```
GET  /api/notifications              - Get all notifications for user
GET  /api/notifications/:id          - Get single notification
PATCH /api/notifications/:id/read    - Mark as read
PATCH /api/notifications/all/read    - Mark all as read
DELETE /api/notifications/:id        - Delete notification
GET  /api/notifications/unread/count - Get unread count
POST /api/notifications              - Create new notification
```

---

### Step 4: Example Backend Implementation (Node.js/Express)

```javascript
// Example backend using Node.js/Express

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Notification = require('../models/Notification');

// Get all notifications for current user
router.get('/notifications', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const notifications = await Notification.find({ userId }).sort({ createdAt: -1 });
    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark notification as read
router.patch('/notifications/:id/read', authMiddleware, async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    res.json(notification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark all as read
router.patch('/notifications/all/read', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    await Notification.updateMany(
      { userId },
      { isRead: true }
    );
    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

---

### Step 5: Environment Configuration

**Create**: `.env.local`

```
# API Configuration
VITE_API_URL=http://localhost:3001/api

# For production
# VITE_API_URL=https://api.yourdomain.com/api
```

**Update**: `src/services/notificationService.js`

```javascript
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
```

---

## 🔄 WebSocket Integration (Real-Time)

For real-time notifications without polling:

```javascript
// src/services/websocketService.js

export class WebSocketService {
  constructor(url) {
    this.url = url;
    this.ws = null;
    this.listeners = new Map();
  }

  connect() {
    this.ws = new WebSocket(this.url);
    
    this.ws.onopen = () => {
      console.log('WebSocket connected');
      this.emit('connected');
    };

    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.emit(data.type, data.payload);
    };

    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      this.emit('error', error);
    };

    this.ws.onclose = () => {
      console.log('WebSocket disconnected');
      this.emit('disconnected');
      // Attempt to reconnect after 3 seconds
      setTimeout(() => this.connect(), 3000);
    };
  }

  send(type, payload) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type, payload }));
    }
  }

  on(type, callback) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, []);
    }
    this.listeners.get(type).push(callback);
  }

  emit(type, data) {
    if (this.listeners.has(type)) {
      this.listeners.get(type).forEach(callback => callback(data));
    }
  }

  disconnect() {
    this.ws?.close();
  }
}

// Usage in NotificationBell
const wsService = new WebSocketService('ws://localhost:3001/notifications');

useEffect(() => {
  wsService.connect();

  wsService.on('new_notification', (notification) => {
    setNotifications(prev => [notification, ...prev]);
  });

  wsService.on('notification_updated', (notification) => {
    setNotifications(prev => 
      prev.map(n => n.id === notification.id ? notification : n)
    );
  });

  return () => wsService.disconnect();
}, []);
```

---

## 🔐 Authentication Headers

All API requests should include authentication:

```javascript
// In notificationService.js
const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getAuthToken()}`
};

// Or for cookie-based auth:
const headers = {
  'Content-Type': 'application/json'
  // Cookies sent automatically with credentials: 'include'
};

fetch(url, {
  headers,
  credentials: 'include' // Include cookies
});
```

---

## 📊 Database Schema Example

```javascript
// Example MongoDB schema
const notificationSchema = {
  _id: ObjectId,
  userId: String,           // Reference to user
  type: String,             // 'appointment', 'status', 'message'
  title: String,
  message: String,
  isRead: Boolean,
  relatedId: String,        // Reference to appointment/patient
  relatedType: String,      // Type of related entity
  createdAt: Date,
  updatedAt: Date,
  metadata: Object          // Additional data as needed
};
```

---

## 🧪 Testing API Integration

```javascript
// Test your API integration
async function testAPI() {
  try {
    // Test 1: Fetch notifications
    const notifications = await notificationService.getNotifications();
    console.log('✅ Fetch notifications:', notifications);

    // Test 2: Mark as read
    const result = await notificationService.markAsRead(notifications[0].id);
    console.log('✅ Mark as read:', result);

    // Test 3: Get unread count
    const count = await notificationService.getUnreadCount();
    console.log('✅ Unread count:', count);
  } catch (error) {
    console.error('❌ API test failed:', error);
  }
}

// Run in browser console: testAPI()
```

---

## 🚀 Deployment Considerations

### Development
```bash
# Run locally with mock data
npm run dev

# Backend on http://localhost:3001
# Frontend on http://localhost:3000
```

### Production
```bash
# Build for production
npm run build

# Environment variables
VITE_API_URL=https://api.yourdomain.com/api

# Deploy to hosting (Vercel, Netlify, etc.)
```

---

## 📝 Environment Variables

| Variable | Development | Production |
|----------|-------------|-----------|
| VITE_API_URL | http://localhost:3001/api | https://api.yourdomain.com/api |
| VITE_WS_URL | ws://localhost:3001 | wss://api.yourdomain.com |
| VITE_AUTH_TOKEN_KEY | authToken | authToken |

---

## ✅ Checklist for API Integration

- [ ] Create `notificationService.js` with API calls
- [ ] Set up environment variables
- [ ] Update NotificationBell component
- [ ] Test API endpoints
- [ ] Implement error handling
- [ ] Add loading states
- [ ] Set up WebSocket (optional, for real-time)
- [ ] Test with real data
- [ ] Handle edge cases
- [ ] Deploy to production

---

## 🐛 Common Issues & Solutions

### Issue: CORS errors
**Solution**: Add CORS headers on backend
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

### Issue: Auth token not included
**Solution**: Check `getAuthToken()` function and token storage
```javascript
function getAuthToken() {
  return sessionStorage.getItem('authToken') || 
         localStorage.getItem('authToken');
}
```

### Issue: API calls not triggering
**Solution**: Check network tab in DevTools, verify API URL
```javascript
console.log('API Base:', API_BASE);
```

---

## 📚 Resources

- [Fetch API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [REST API Best Practices](https://restfulapi.net/)
- [WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)

---

## 🎯 Ready to Deploy!

Your notification system is designed to seamlessly transition from mock data to a real API. All the groundwork is in place!

**Next Steps**:
1. Set up your backend API
2. Create the endpoints
3. Update the service file
4. Test the integration
5. Deploy!

---

**Status**: ✅ Ready for API Integration  
**Complexity**: Medium  
**Estimated Time**: 2-4 hours  

