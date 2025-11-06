# Investment Ledger - Admin & User Panel

A comprehensive frontend application for investment management with admin and user dashboards.

## 🚀 Features

### Admin Panel
- **Login with Email OTP** - Secure authentication with demo OTP (50-second timer)
- **User Management** - View, edit, and manage all registered users
- **Package Management** - Create investment packages with 60% user / 40% admin profit sharing
- **Daily Funds Distribution** - Distribute earnings to users based on percentage
- **Transaction History** - Complete funds transaction tracking
- **Withdrawal Management** - Approve/reject user withdrawal requests with status tracking

### User Panel
- **Secure Registration** - Name, Email, Mobile, User ID, Password with OTP verification
- **Investment Dashboard** - View invested amount, daily earnings, monthly earnings
- **Investment Packages** - Browse and invest in available packages
- **Funds Credit History** - Track all earnings and transactions
- **Withdrawal Requests** - Request withdrawals from admin with status tracking

### Security Features
- **Email OTP Verification** - Demo OTP system with 50-second countdown
- **Role-based Access** - Separate admin and user interfaces
- **Input Validation** - Form validation and error handling
- **Secure Authentication** - Protected routes and session management

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1 with Vite
- **Routing**: React Router DOM 7.9.5
- **Styling**: Custom CSS with responsive design
- **State Management**: React Hooks
- **Data Storage**: LocalStorage (for demo purposes)
- **Animation**: Framer Motion 12.23.24

## 📱 Demo Credentials

### Admin Login
- **User ID**: `admin`
- **Password**: `admin123`

### User Login
- **User ID**: `amit` | **Password**: `user123`
- **User ID**: `riya` | **Password**: `user123`
- **User ID**: `rajesh` | **Password**: `user123`
- **User ID**: `priya` | **Password**: `user123`

## 🎯 Key Features Implemented

### Admin Dashboard
✅ User statistics and management  
✅ Package creation with profit sharing (60% user, 40% admin)  
✅ Daily funds distribution system  
✅ Transaction history with filtering  
✅ Withdrawal approval system  
✅ Real-time data updates  

### User Dashboard
✅ Investment summary with earnings display  
✅ Package browsing and investment  
✅ Funds history with transaction details  
✅ Withdrawal request system  
✅ Balance tracking and validation  

### OTP System
✅ Demo OTP generation (6-digit)  
✅ 50-second countdown timer  
✅ Email display for verification  
✅ Resend OTP functionality  
✅ Success/error handling  

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

4. **Login**
   - Use admin credentials for admin panel
   - Use user credentials for user dashboard
   - Complete OTP verification (demo OTP shown on right side)

## 📊 Sample Data

The application comes pre-loaded with:
- 1 Admin user
- 4 Sample users with different investment amounts
- 4 Investment packages (₹5K to ₹50K)
- Sample transactions and withdrawal requests
- Realistic earnings calculations

## 🎨 UI/UX Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern Interface** - Clean, professional design
- **Interactive Elements** - Hover effects and smooth transitions
- **Color-coded Status** - Visual indicators for different states
- **Real-time Updates** - Instant data refresh after actions
- **Form Validation** - Comprehensive input validation

## 🔧 Customization

The application is built with modularity in mind:
- Easy to modify profit sharing percentages
- Configurable minimum withdrawal amounts
- Customizable OTP timer duration
- Flexible package creation system
- Extensible user roles and permissions

## 📝 Notes

- This is a **frontend-only demo** application
- Uses localStorage for data persistence
- OTP system is simulated (shows demo OTP for testing)
- In production, integrate with real backend APIs
- Email OTP would require actual email service integration
- Payment gateway integration needed for real investments

## 🚀 Production Considerations

For production deployment:
1. Replace localStorage with proper database
2. Implement real email OTP service
3. Add payment gateway integration
4. Implement proper authentication/authorization
5. Add data encryption and security measures
6. Set up proper error logging and monitoring