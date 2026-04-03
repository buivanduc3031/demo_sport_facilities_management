# Sport Facility Booking - Frontend (React)

Frontend React application cho hệ thống đặt sân thể thao trực tuyến.

## Technology Stack

- **Framework**: React 18.2.0
- **Routing**: React Router v6.14.0
- **HTTP Client**: Axios
- **UI Framework**: Bootstrap 5.3.0 + React-Bootstrap
- **Build Tool**: Create React App

## Features

✅ User authentication (Login/Register)
✅ View facility list with search & pagination
✅ View facility details with courts & reviews
✅ Book courts with timeslot selection
✅ View my bookings
✅ Cancel bookings
✅ JWT token management
✅ Protected routes
✅ Responsive design with Bootstrap

## Installation

### Prerequisites
- Node.js 14+ installed
- Backend API running on http://localhost:8081

### Setup

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create .env file (already exists with default values)
# REACT_APP_API_BASE_URL=http://localhost:8081
```

## Running the Application

```bash
# Start development server
npm start

# Open http://localhost:3000 in your browser
```

The app will automatically reload when you make changes.

## Build for Production

```bash
npm run build
```

This builds the app for production and generates optimized files in the `build` folder.

## Project Structure

```
frontend/
├── public/
│   └── index.html              # Main HTML file
├── src/
│   ├── components/
│   │   ├── Login.js            # Login page
│   │   ├── Register.js         # Register page
│   │   ├── Navigation.js       # Navigation bar
│   │   ├── ProtectedRoute.js   # Protected route wrapper
│   │   ├── FacilityList.js     # Facility list page
│   │   ├── FacilityDetail.js   # Facility detail page
│   │   ├── BookingForm.js      # Booking form
│   │   └── MyBookings.js       # My bookings page
│   ├── services/
│   │   ├── api.js              # Axios instance with JWT interceptor
│   │   ├── authService.js      # Authentication API calls
│   │   ├── facilityService.js  # Facility API calls
│   │   ├── courtService.js     # Court API calls
│   │   ├── bookingService.js   # Booking API calls
│   │   ├── timeslotService.js  # Timeslot API calls
│   │   └── reviewService.js    # Review API calls
│   ├── context/
│   │   └── AuthContext.js      # Global auth state & provider
│   ├── App.js                  # Main app component with routing
│   └── index.js                # Entry point
├── .env                        # Environment variables
├── .gitignore                  # Git ignore file
├── package.json                # Dependencies
└── README.md                   # This file
```

## How It Works

### Authentication Flow

1. User registers with email, password, fullName, phone
2. Backend returns JWT token + user info
3. Token is stored in localStorage
4. Token is automatically added to every API request via Axios interceptor
5. If token expires (401 response), user is redirected to login
6. On logout, token is removed from localStorage

### API Integration

All API calls use the Axios instance defined in `src/services/api.js` which:
- Sets base URL to backend API
- Automatically includes JWT token in request headers
- Handles 401 errors by redirecting to login
- Provides centralized error handling

### Public Routes
- `/` - Facility list
- `/facility/:id` - Facility detail
- `/login` - Login page
- `/register` - Register page

### Protected Routes (Require Authentication)
- `/booking/:courtId` - Book a court
- `/my-bookings` - View my bookings

## Usage

### Register & Login
1. Go to `/register` to create account
2. Go to `/login` to login
3. Token is automatically saved in localStorage

### Browse Facilities
1. Homepage (/) shows list of facilities
2. Use search bar to find facilities
3. Click "Xem chi tiết" to view facility details

### Book a Court
1. Go to facility detail page
2. Click "Đặt sân này" on a court
3. Select booking date and timeslot
4. Click "Đặt Sân" to confirm
5. View booking in "Đặt sân của tôi"

### Manage Bookings
1. Click "Đặt sân của tôi" in navigation
2. View all your bookings with status
3. Cancel pending/confirmed bookings

## Environment Variables

`.env` file contains:
```
REACT_APP_API_BASE_URL=http://localhost:8081
```

Change this if backend is running on different host/port.

## Testing

To test the application:

1. **Authentication**
   - Register new account
   - Login with credentials
   - Token should be saved in localStorage

2. **Facility Search**
   - Use search to find facilities
   - Pagination should work

3. **Booking**
   - Select a court from facility detail
   - Book with future date
   - Booking should appear in my bookings

4. **Error Handling**
   - Try invalid email/password
   - Try booking without login (should redirect to login)
   - Try accessing protected route without auth

## Troubleshooting

### "Cannot connect to API"
- Ensure backend is running on http://localhost:8081
- Check Network tab in browser DevTools
- Verify .env file has correct API_BASE_URL

### "Token expired or invalid"
- Clear localStorage: `localStorage.clear()`
- Login again to get new token

### "CORS errors"
- Ensure backend is running (not just code)
- Backend should have CORS configured for http://localhost:3000

### Form shows loading spinner forever
- Check browser console for errors
- Verify backend API is responding

## Next Steps

Potential enhancements:
- Add review submission form
- Add profile page
- Add facility admin panel
- Add booking history/export
- Add push notifications
- Add payment integration
- Add map view for facilities

## Notes

- This is a client-side application. Backend must be running separately.
- All authentication is done via JWT tokens stored in localStorage.
- Backend API documentation can be found in backend/API_TESTING_GUIDE.md

## Support

For issues or questions, refer to:
- Backend documentation: `backend/HELP.md`
- API testing guide: `backend/API_TESTING_GUIDE.md`
- Development notes: `backend/PROGRESS.md`
