# FRONTEND SETUP - COMPLETE ✅

## 🎉 Frontend React Application Created Successfully!

### What Was Created

Frontend React application là một web app hoàn chỉnh với các tính năng:
- ✅ User authentication (Login/Register)
- ✅ JWT token management  
- ✅ Facility search & listing
- ✅ Facility detail page
- ✅ Court booking system
- ✅ My bookings management
- ✅ Protected routes
- ✅ Bootstrap responsive design

---

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html                    # Main HTML file
├── src/
│   ├── components/
│   │   ├── Login.js                  # 🔐 Login page
│   │   ├── Register.js               # 🔐 Register page
│   │   ├── Navigation.js             # 🧭 Navigation bar
│   │   ├── ProtectedRoute.js         # 🔒 Protected route wrapper
│   │   ├── FacilityList.js           # 📋 Facility list (search & pagination)
│   │   ├── FacilityDetail.js         # 🏟️ Facility details (courts & reviews)
│   │   ├── BookingForm.js            # 📅 Court booking form
│   │   └── MyBookings.js             # 📝 User's bookings
│   │
│   ├── services/
│   │   ├── api.js                    # 🔗 Axios instance + JWT interceptor
│   │   ├── authService.js            # 🔐 Authentication API calls
│   │   ├── facilityService.js        # 🏢 Facility API calls
│   │   ├── courtService.js           # 🎾 Court API calls
│   │   ├── bookingService.js         # 📅 Booking API calls
│   │   ├── timeslotService.js        # ⏰ Timeslot API calls
│   │   └── reviewService.js          # ⭐ Review API calls
│   │
│   ├── context/
│   │   └── AuthContext.js            # 🌍 Global authentication state
│   │
│   ├── App.js                        # Main app component with routing
│   └── index.js                      # Entry point
│
├── node_modules/                     # Dependencies (1325 packages)
├── .env                              # Environment variables
├── .gitignore                        # Git ignore rules
├── package.json                      # Project configuration
├── README.md                         # Frontend documentation
└── FRONTEND_SETUP.md                 # This file
```

---

## 🚀 Quick Start

### 1️⃣ Start the Frontend

```bash
cd frontend
npm start
```

The app will open at **http://localhost:3000** automatically.

### 2️⃣ Verify Backend is Running

Make sure backend is running on **http://localhost:8081**:

```bash
cd backend
./mvnw spring-boot:run
```

Or if already running on another terminal, just verify it's accessible.

### 3️⃣ Use the Application

1. **Register**: Go to `/register` and create account
2. **Login**: Go to `/login` and login
3. **Browse**: View facilities on homepage
4. **Book**: Click on a facility and book a court
5. **My Bookings**: View and manage your bookings

---

## 📋 Technology Stack

| Technology | Version | Purpose |
|-------------|---------|---------|
| React | 18.2.0 | UI Framework |
| React Router DOM | 6.14.0 | Client-side routing |
| Axios | 1.4.0 | HTTP client for API calls |
| Bootstrap | 5.3.0 | CSS framework |
| React-Bootstrap | 2.8.0 | Bootstrap components for React |
| Create React App | 5.0.1 | Build tool |

---

## 🔐 Authentication System

### How It Works

1. **Register**
   - User submits: email, password, fullName, phone
   - Backend returns: JWT token + user info
   - Token stored in localStorage

2. **Login**
   - User submits: email, password
   - Backend returns: JWT token + user info
   - Token stored in localStorage

3. **API Calls**
   - Every request automatically includes: `Authorization: Bearer <token>`
   - Handled by Axios interceptor in `src/services/api.js`

4. **Token Expiration**
   - If token expires (401 response)
   - User automatically redirected to login
   - Token removed from localStorage

### Local Storage Keys

- `token` - JWT token for authentication
- `user` - User info (userId, email, fullName)

---

## 🛣️ Routes

### Public Routes (No Auth Required)
- `/` → Facility list page
- `/facility/:id` → Facility detail page
- `/login` → Login page
- `/register` → Register page

### Protected Routes (Authentication Required)
- `/booking/:courtId` → Book a court
- `/my-bookings` → View my bookings

---

## 🔄 API Integration

### Axios Instance (`src/services/api.js`)

```javascript
// Automatically adds JWT token to every request
Authorization: Bearer <token>

// Handles 401 (Unauthorized) errors
- Removes expired token from localStorage
- Redirects to login page
```

### Services

Each service module wraps API calls:

- **authService** - Login, Register, Logout
- **facilityService** - Get facilities, create/update/delete
- **courtService** - Get courts by facility, book courts
- **bookingService** - Create, update, cancel bookings
- **timeslotService** - Get available timeslots
- **reviewService** - Get and create reviews

---

## 📱 Features Overview

### 1️⃣ Authentication
- Register with email, password, full name, phone
- Login with email & password
- Logout functionality
- JWT token persistent across browser sessions
- Protected routes (redirect to login if unauthenticated)

### 2️⃣ Facility Browsing
- View list of facilities
- Search facilities by name
- Pagination (10 facilities per page)
- Click facility to view details

### 3️⃣ Facility Details
- View facility information
- List all courts in facility
- View court details (type, dimension, price/hour)
- View customer reviews and ratings
- "Book this court" button for authenticated users

### 4️⃣ Booking System
- Select court to book
- Choose booking date (must be future date)
- Select timeslot (available hours)
- Confirm booking
- Booking appears in "My Bookings"

### 5️⃣ My Bookings
- List all user's bookings
- Show booking status (PENDING, CONFIRMED, COMPLETED, CANCELLED)
- Cancel bookings (only if PENDING or CONFIRMED)
- Pagination support
- Display court info, date, time, price

### 6️⃣ Navigation
- Responsive navbar
- Show user name when logged in
- Links to main pages
- Logout button

---

## 🧪 Testing Checklist

### ✅ Step 1: Register
```
1. Go to localhost:3000/register
2. Fill form:
   - Email: testuser@example.com
   - Full Name: Test User
   - Phone: 0123456789
   - Password: password123
3. Click "Đăng Ký"
4. Should redirect to home page
5. Token should be in localStorage
```

### ✅ Step 2: Login
```
1. Logout first (click "Đăng xuất" in navbar)
2. Go to localhost:3000/login
3. Enter email & password
4. Click "Đăng Nhập"
5. Should redirect to home page
```

### ✅ Step 3: Browse Facilities
```
1. On home page, see list of facilities
2. Use search bar to find facilities
3. Test pagination (next, previous buttons)
4. Click "Xem chi tiết" on any facility
```

### ✅ Step 4: Book a Court
```
1. On facility detail page
2. Click "Đặt sân này" button
3. Select future date
4. Select timeslot
5. Click "Đặt Sân"
6. Should see "Đặt sân thành công" message
```

### ✅ Step 5: View My Bookings
```
1. Click "Đặt sân của tôi" in navbar
2. Should see list of your bookings
3. Show booking status, date, time, price
4. Can cancel pending/confirmed bookings
5. Test pagination
```

### ✅ Step 6: Protected Routes
```
1. Logout (clear token)
2. Try to visit /my-bookings
3. Should redirect to /login
4. Same for /booking/:courtId
```

---

## 🐛 Troubleshooting

### Issue: "Cannot connect to API"
**Solution:**
- Check backend is running: `cd backend && ./mvnw spring-boot:run`
- Verify it's on http://localhost:8081
- Check Network tab in browser DevTools (F12)
- If using different port, update `.env` file

### Issue: "Token is undefined"
**Solution:**
- Open DevTools → Storage → localStorage
- Check if `token` key exists
- If not, login again
- Check browser console for errors

### Issue: "CORS error when calling API"
**Solution:**
- Backend must be running (not just code compilation)
- Backend should have CORS configured
- Verify backend is actually listening on port 8081
- Check if SecurityConfig allows requests from localhost:3000

### Issue: "npm start hangs or fails"
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Try again
npm start
```

### Issue: "Form shows loading spinner forever"
**Solution:**
- Check browser console for JavaScript errors (F12)
- Check Network tab for API responses
- Verify backend is responding to API calls
- Check if token is valid

---

## 📚 File Descriptions

### Components

**Login.js**
- Email & password form
- Calls `authService.login()`
- Stores token in localStorage
- Redirects to home on success
- Shows validation errors

**Register.js**
- Email, password, fullName, phone form
- Calls `authService.register()`
- Validates form fields
- Email, password, phone format validation
- Redirects to home on success

**Navigation.js**
- Top navbar with brand, menu
- Shows user name when logged in
- Logout button
- Links to main pages
- Responsive on mobile

**ProtectedRoute.js**
- Wraps protected pages
- Checks if user is authenticated
- Redirects to login if not
- Shows loading spinner while checking auth

**FacilityList.js**
- Displays list of facilities
- Search functionality
- Pagination (10 per page)
- Card layout with facility info
- "Xem chi tiết" button

**FacilityDetail.js**
- Shows facility info
- Lists courts with details
- Shows customer reviews
- Link to book each court
- Back button

**BookingForm.js**
- Date picker for booking date
- Timeslot dropdown
- Validation (future date only)
- Creates booking on submit
- Shows success/error messages

**MyBookings.js**
- List of user's bookings
- Shows booking status
- Cancel button for pending/confirmed
- Pagination support
- "No bookings" message

### Services

**api.js**
- Axios instance with base URL
- JWT interceptor (adds token to requests)
- 401 error handler (redirect to login)
- Centralized API configuration

**authService.js**
- `register()` - Create new account
- `login()` - Authenticate user
- `logout()` - Clear auth data
- `getToken()` - Get token from localStorage
- `getUser()` - Get user info from localStorage
- `isAuthenticated()` - Check if user is logged in

**facilityService.js**
- `getFacilities()` - List facilities with pagination & search
- `getFacilityDetail()` - Get facility info
- `createFacility()` - Create new facility (protected)
- `updateFacility()` - Update facility (protected)
- `deleteFacility()` - Delete facility (protected)

**courtService.js**
- `getCourtsByFacility()` - List courts in facility
- `getCourtDetail()` - Get court info
- `createCourt()` - Create court (protected)
- `updateCourt()` - Update court (protected)
- `deleteCourt()` - Delete court (protected)

**bookingService.js**
- `getMyBookings()` - List user's bookings (protected)
- `getBookingDetail()` - Get booking info (protected)
- `createBooking()` - Create booking (protected)
- `updateBooking()` - Update booking (protected)
- `cancelBooking()` - Cancel booking (protected)

**timeslotService.js**
- `getTimeslotsByCourt()` - List available timeslots
- `getTimeslotDetail()` - Get timeslot info
- `createTimeslot()` - Create timeslot (protected)
- `updateTimeslot()` - Update timeslot (protected)
- `deleteTimeslot()` - Delete timeslot (protected)

**reviewService.js**
- `getReviewsByFacility()` - List reviews with pagination
- `getReviewDetail()` - Get review info (protected)
- `createReview()` - Add review (protected)
- `updateReview()` - Update review (protected)
- `deleteReview()` - Delete review (protected)

### Context

**AuthContext.js**
- `useAuth()` hook - Access auth state anywhere
- `AuthProvider` - Wraps app with auth context
- State: user, token, loading, isAuthenticated
- Functions: register(), login(), logout()
- Auto-loads token/user from localStorage on app start

### Main App Files

**index.js**
- React entry point
- Imports Bootstrap CSS
- Renders App component to #root

**App.js**
- Root component with Router setup
- Wraps app with AuthProvider
- Routes all pages
- Includes Navigation on every page
- Protected routes use ProtectedRoute component

---

## 🌐 Environment Variables

File: `.env`

```env
REACT_APP_API_BASE_URL=http://localhost:8081
```

Change this if backend is on different host/port.

Note: Variables must start with `REACT_APP_` to be available in frontend.

---

## 📦 Build for Production

### Build

```bash
npm run build
```

Creates optimized `build/` folder ready for deployment.

### Deploy

The `build/` folder can be deployed to:
- Static hosting (Netlify, Vercel, GitHub Pages)
- Web server (Nginx, Apache)
- Docker container
- Azure Static Web Apps

---

## 🎯 Next Steps

1. **Start frontend**: `npm start`
2. **Verify backend**: Running on port 8081
3. **Create account**: Register at `/register`
4. **Test features**: Browse, book, manage bookings
5. **Review code**: Understand flow and structure

---

## 📞 Support

### Documentation
- Frontend: See [README.md](README.md)
- Backend: See [backend/HELP.md](../backend/HELP.md)
- API Tests: See [backend/API_TESTING_GUIDE.md](../backend/API_TESTING_GUIDE.md)
- Progress: See [backend/PROGRESS.md](../backend/PROGRESS.md)

### Debugging
- 🔍 Open DevTools: Press F12
- 📋 Check Console tab for JavaScript errors
- 🌐 Check Network tab for API responses
- 💾 Check Storage tab for localStorage/cookies

### Common Issues
- **Backend not connecting**: Check if port 8081 is accessible
- **Login not working**: Verify backend auth endpoints
- **Token expired**: Logout and login again
- **CORS error**: Ensure backend SecurityConfig allows localhost:3000

---

## 🎉 You're All Set!

Your React frontend is now fully set up with:
- ✅ All pages and components
- ✅ Authentication system  
- ✅ API integration
- ✅ Bootstrap styling
- ✅ Protected routes
- ✅ Error handling

**Ready to run?**
```bash
cd frontend
npm start
```

Backend + Frontend workflow:
1. Terminal 1: `cd backend && ./mvnw spring-boot:run`
2. Terminal 2: `cd frontend && npm start`
3. Browser: http://localhost:3000

Happy coding! 🚀
