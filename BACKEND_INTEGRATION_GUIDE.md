# 🔧 Backend Integration Guide

This guide shows how your backend should return user data for proper integration with the role-based navbar system.

## API Response Format

### Successful Login Response
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Arslan Ahmed",
    "email": "arslan@example.com",
    "role": "admin",
    "phone_number": "+92-300-1234567",
    "created_at": "2024-01-15T10:00:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Successful Signup Response
```json
{
  "success": true,
  "message": "Account created successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Ali Khan",
    "email": "alikhaan@example.com",
    "role": "user",
    "phone_number": "+92-300-9876543",
    "created_at": "2024-02-28T15:30:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Error Response
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

## Key Requirements

### Required Fields in User Object
```javascript
{
  "_id": "unique user identifier",        // Required for ProtectedRoute
  "name": "User's Full Name",              // Required for navbar display
  "email": "user@example.com",             // Optional
  "role": "admin|user|driver",             // Required! Determines navbar
  "phone_number": "optional phone"         // Optional
}
```

### Role Values
- **admin** - Full access to admin panel
- **user** - Regular user (emergency form, chat)
- **driver** - Driver role (if supported)
- **other** - Any other custom role

## Backend Code Examples

### Express.js Login Route

```javascript
// backend/routes/authRoutes.js

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate token
    const token = jwt.sign(
      { 
        userId: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Set cookie (optional but recommended)
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    // IMPORTANT: Return user data WITH role
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,  // ← MUST be included
        phone_number: user.phone_number
      },
      token: token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});
```

### Express.js Signup Route

```javascript
// backend/routes/authRoutes.js

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, phone_number } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Create new user with 'user' role by default
    const newUser = await User.create({
      name,
      email,
      password, // Password should be hashed in the schema pre-save hook
      phone_number,
      role: 'user' // Default role for new users
    });

    // Generate token
    const token = jwt.sign(
      { 
        userId: newUser._id,
        role: newUser.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Set cookie (optional)
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    // IMPORTANT: Return user data WITH role
    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,  // ← MUST be included
        phone_number: newUser.phone_number
      },
      token: token
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during signup'
    });
  }
});
```

### Verify Token Route (Optional)

```javascript
// backend/routes/authRoutes.js
// Called on app startup to verify persistent login

router.get('/verify', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,  // ← Include role
        phone_number: user.phone_number
      }
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token invalid'
    });
  }
});
```

### Logout Route

```javascript
// backend/routes/authRoutes.js

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
});
```

## MongoDB User Schema Example

```javascript
// backend/models/User.js

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /.+\@.+\..+/
  },
  password: {
    type: String,
    required: true,
    select: false // Don't return password by default
  },
  phone_number: {
    type: String,
    default: null
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'driver'],
    default: 'user'  // New users are 'user' by default
  },
  is_active: {
    type: Boolean,
    default: true
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});

// Password hashing middleware
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Password comparison method
userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

## Authentication Middleware

```javascript
// backend/middleware/authMiddleware.js

const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }
    req.userId = user.userId;
    req.userRole = user.role;
    next();
  });
};

// Check if user is admin
const authorizeAdmin = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin only.'
    });
  }
  next();
};

module.exports = {
  authenticateToken,
  authorizeAdmin
};
```

## Admin Routes Protection Example

```javascript
// backend/routes/adminRoutes.js

const express = require('express');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// All admin routes protected with auth + admin check
router.use(authenticateToken);
router.use(authorizeAdmin);

// Admin can only access these routes
router.get('/drivers', async (req, res) => {
  // ... admin only code
});

router.post('/create-driver', async (req, res) => {
  // ... admin only code
});

module.exports = router;
```

## Important Notes ⚠️

1. **Role must be included** - Without the role field, the navbar won't know what to display
2. **Token validation** - Always validate JWT tokens server-side
3. **Password hashing** - Never store plain passwords
4. **CORS headers** - Set proper CORS if frontend and backend on different domains
5. **HttpOnly cookies** - Use httpOnly flag to prevent XSS attacks
6. **Role-based backend** - Protect admin routes on backend too, not just frontend

## Testing Endpoints

### Using cURL

```bash
# Login
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'

# Signup
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone_number": "+92-300-1234567"
  }'

# Protected Route
curl -X GET http://localhost:5000/api/admin/drivers \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using PostMan

1. Create POST request to `http://localhost:5000/auth/login`
2. Set Body → raw → JSON
3. Enter credentials
4. Copy token from response
5. Use token in Authorization header for protected routes

## Database Admin Creation

```javascript
// Script to create admin user

const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (adminExists) {
      console.log('Admin already exists');
      return;
    }

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123', // Will be hashed by pre-save hook
      role: 'admin'
    });

    console.log('Admin created:', admin);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

createAdmin();
```

Run: `node scripts/createAdmin.js`

---

## Next Steps

1. Ensure your login endpoint returns user data with role
2. Ensure your signup endpoint returns user data with role
3. Test with cURL or Postman
4. Integrate with frontend using AuthContext
5. Test navbar changes based on role
