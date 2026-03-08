# 🏗️ Role-Based Navbar System - Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     REACT APPLICATION                       │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              <AuthProvider>                          │  │
│  │  (Wraps entire app - provides auth context)         │  │
│  │                                                       │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │            <Nav_Modern />                      │ │  │
│  │  │  ┌──────────────────────────────────────────┐ │ │  │
│  │  │  │ Uses useAuth() to get user role        │ │ │  │
│  │  │  │ Shows different links based on role    │ │ │  │
│  │  │  │ Admin | User | Guest (3 states)       │ │ │  │
│  │  │  └──────────────────────────────────────────┘ │ │  │
│  │  │                                                │ │  │
│  │  │  ┌──────────────────────────────────────────┐ │ │  │
│  │  │  │      <Routes>                           │ │ │  │
│  │  │  │                                          │ │ │  │
│  │  │  │  Public Routes:                         │ │ │  │
│  │  │  │  ├─ /                 → Home            │ │ │  │
│  │  │  │  ├─ /about            → About           │ │ │  │
│  │  │  │  ├─ /login            → Login           │ │ │  │
│  │  │  │  └─ /signup           → Signup          │ │ │  │
│  │  │  │                                          │ │ │  │
│  │  │  │  Protected User Routes:                 │ │ │  │
│  │  │  │  ├─ /fillform      → Emergency Form    │ │ │  │
│  │  │  │  └─ /chatus        → Chat              │ │ │  │
│  │  │  │                                          │ │ │  │
│  │  │  │  Protected Admin Routes:                │ │ │  │
│  │  │  │  ├─ /admin         → Dashboard          │ │ │  │
│  │  │  │  ├─ /allDrivers    → All Drivers       │ │ │  │
│  │  │  │  ├─ /createDriver  → Create Driver     │ │ │  │
│  │  │  │  └─ /admin/users   → User Management   │ │ │  │
│  │  │  │                                          │ │ │  │
│  │  │  └──────────────────────────────────────────┘ │ │  │
│  │  │                                                │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │        <FooterModern />                        │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
                    ┌──────────────┐
                    │   Backend    │
                    │   API        │
                    └────────┬─────┘
                             │
                    ┌────────▼────────┐
                    │  Returns User   │
                    │  {              │
                    │   _id,          │
                    │   name,         │
                    │   role:'admin'  │
                    │   token         │
                    │  }              │
                    └────────┬────────┘
                             │
                    ┌────────▼──────────┐
                    │ Login Component   │
                    │ calls login()     │
                    └────────┬──────────┘
                             │
                    ┌────────▼────────────────┐
                    │  AuthContext.login()    │
                    │  Stores user data       │
                    │  Updates state          │
                    └────────┬────────────────┘
                             │
         ┌───────────────────┼───────────────────┐
         │                   │                   │
    ┌────▼────┐         ┌────▼────┐        ┌────▼────┐
    │localStorage  │  AuthState  │  Cookies│
    ├──────────┤   ├─────────────┤   ├─────────────┤
    │token     │   │user:        │   │token=xyz... │
    │userName  │   │  _id        │   │user={...}   │
    │userRole  │   │  name       │   │             │
    │_id       │   │  role       │   │             │
    └────┬─────┘   │  token      │   └────┬────────┘
         │         └────────┬────┘        │
         └──────────────┬───┴─────────────┘
                        │
                   ┌────▼──────────────────┐
                   │  Navbar Renders       │
                   │  useAuth() provides:  │
                   │  - user data          │
                   │  - isAdmin()          │
                   │  - logout()           │
                   └────┬──────────────────┘
                        │
         ┌──────────────┼──────────────┐
         │              │              │
    ┌────▼────┐  ┌─────▼─────┐  ┌────▼─────┐
    │  Guest  │  │  Admin    │  │   User   │
    ├─────────┤  ├───────────┤  ├──────────┤
    │ Home    │  │Dashboard  │  │ Home     │
    │About    │  │Drivers    │  │About     │
    │Contact  │  │Settings   │  │Contact   │
    │Login    │  │Users      │  │Form      │
    │SignUp   │  │Logout     │  │Chat      │
    └─────────┘  └───────────┘  │Logout    │
                                 └──────────┘
```

## Component Hierarchy

```
App.js
│
├─ <AuthProvider>              ← Provides auth context
│  │
│  ├─ <BrowserRouter>
│  │  │
│  │  ├─ <Nav_Modern />        ← Uses useAuth() for role-based nav
│  │  │  ├─ General Links (always shown)
│  │  │  ├─ User Links (if logged in as user)
│  │  │  ├─ Admin Panel (if logged in as admin)
│  │  │  └─ Auth Buttons (Login/Signup or Logout)
│  │  │
│  │  ├─ <main>
│  │  │  │
│  │  │  ├─ Public Routes
│  │  │  │  ├─ <Home />
│  │  │  │  ├─ <About />
│  │  │  │  ├─ <Login />        ← Uses login() on success
│  │  │  │  └─ <Signup />       ← Uses login() on success
│  │  │  │
│  │  │  └─ Protected Routes
│  │  │     ├─ <ProtectedRoute> ← Checks role
│  │  │     │  ├─ <Admin />
│  │  │     │  ├─ <AllDrivers />
│  │  │     │  └─ <AdminUsers />
│  │  │     │
│  │  │     └─ <ProtectedRoute>
│  │  │        ├─ <EmergencyForm />
│  │  │        └─ <Chat />
│  │  │
│  │  └─ <Footer />
```

## Authentication Flow

```
┌────────────────────────────────────────────────────────────┐
│                   AUTH FLOW - STEP BY STEP                 │
└────────────────────────────────────────────────────────────┘

STEP 1: INITIAL LOAD
────────────────────
App starts
└─ AuthProvider initializes
   └─ Checks localStorage for stored user
      ├─ If found: restores user data, setIsLoggedIn(true)
      └─ If not found: user = null, setIsLoggedIn(false)
         └─ User sees guest navbar

STEP 2: USER LOGIN
──────────────────
User fills login form with email/password
└─ Frontend sends to Backend API
   └─ Backend validates credentials
      ├─ Success: Returns user + token
      │  └─ Frontend calls login(userData)
      │     └─ AuthContext.login() runs:
      │        1. setUser(userData)
      │        2. setIsLoggedIn(true)
      │        3. Stores in localStorage
      │        4. Stores in cookies
      │     └─ Navbar re-renders with new role-based links
      │
      └─ Error: Backend returns error message
         └─ Frontend shows error to user
            └─ User stays on login page

STEP 3: NAVIGATION ACCESS
──────────────────────────
User clicks link to new page
└─ Route checks if protected
   ├─ Public route: Show immediately
   │
   ├─ Protected route with ProtectedRoute:
   │  └─ Check: isLoggedIn? 
   │     ├─ No: Redirect to /login
   │     └─ Yes: Check: hasRole(admin)?
   │        ├─ No: Redirect to /
   │        └─ Yes: Show protected page

STEP 4: PAGE REFRESH
─────────────────────
User refreshes browser (F5)
└─ AuthProvider initializes again
   └─ Checks localStorage
      ├─ Token found: restores user
      │  └─ Navbar shows logged-in state
      │
      └─ Token not found: resets to guest
         └─ Navbar shows guest state

STEP 5: USER LOGOUT
────────────────────
User clicks Logout button
└─ Frontend calls logout()
   └─ AuthContext.logout() runs:
      1. setUser(null)
      2. setIsLoggedIn(false)
      3. Clears localStorage
      4. Clears cookies
   └─ Navbar re-renders as guest navbar
   └─ Redirects to home page
      └─ User can no longer access protected pages
```

## State Management Structure

```
AuthContext
│
├─ state: user
│  └─ { _id, name, email, role, token }
│
├─ state: isLoggedIn
│  └─ boolean (true/false)
│
├─ state: isLoading
│  └─ boolean (loading during initialization)
│
├─ function: login(userData)
│  ├─ Validates input
│  ├─ Updates state
│  ├─ Stores in localStorage
│  └─ Stores in cookies
│
├─ function: logout()
│  ├─ Clears state
│  ├─ Clears localStorage
│  ├─ Clears cookies
│  └─ Navigates to home
│
├─ function: hasRole(role)
│  └─ Returns true if user has that role
│
└─ function: isAdmin()
   └─ Returns true if role === 'admin'
```

## Protected Route Logic

```
User tries to access /admin
│
└─ ProtectedRoute component runs
   │
   ├─ Check: isLoading?
   │  ├─ Yes: Show loading spinner
   │  │   └─ Wait for context to initialize
   │  │
   │  └─ No: Continue
   │
   ├─ Check: isLoggedIn?
   │  ├─ No: Redirect to /login
   │  │   └─ User not authenticated
   │  │
   │  └─ Yes: Continue
   │
   ├─ Check: hasRole('admin')?
   │  ├─ No: Redirect to / (home)
   │  │   └─ User is logged in but not admin
   │  │
   │  └─ Yes: Render children
   │      └─ Show admin page / component

Result:
┌──────────────────────────────────────────┐
│ Guest User      → Redirect to /login     │
│ Regular User    → Redirect to /          │
│ Admin User      → Show protected page    │
└──────────────────────────────────────────┘
```

## Navbar Link Selection Logic

```
App loads
│
└─ Navbar uses useAuth()
   │
   ├─ Get: isLoggedIn?
   │
   ├─ Get: user?.role
   │
   └─ Decision Tree:
   
      ┌─────────────────────────────────────┐
      │ isLoggedIn === false (Not logged in)│
      └─────────────┬───────────────────────┘
                    │
         ┌──────────▼──────────┐
         │ Show Guest Navbar   │
         ├─────────────────────┤
         │ Home                │
         │ About Us            │
         │ Contact             │
         │ [Login]             │
         │ [Sign Up]           │
         └─────────────────────┘
      
      ┌──────────────────────────────────────┐
      │ isLoggedIn === true & role === 'admin'│
      └──────────────┬──────────────────────┘
                     │
         ┌───────────▼───────────┐
         │ Show Admin Navbar     │
         ├──────────────────────┤
         │ [Admin Panel ▼]      │
         │ ├─ Dashboard         │
         │ ├─ All Drivers       │
         │ ├─ Create Driver     │
         │ ├─ Check Driver      │
         │ ├─ Send Email        │
         │ └─ ...other tools    │
         │ [Ali Admin] [ADMIN]  │
         │ [Logout]             │
         └──────────────────────┘
      
      ┌──────────────────────────────────────┐
      │ isLoggedIn === true & role === 'user' │
      └──────────────┬──────────────────────┘
                     │
         ┌───────────▼──────────┐
         │ Show User Navbar     │
         ├─────────────────────┤
         │ Home                │
         │ About Us            │
         │ Contact             │
         │ Fill Emergency Form │
         │ Chat Us             │
         │ [Ali Khan] [USER]   │
         │ [Logout]            │
         └─────────────────────┘
```

## API Integration Points

```
Frontend                          Backend
─────────────────────────────────────────────────────

Login Component    POST /auth/login       
├─ email                                  
└─ password    ──────────────────────▶    Validate
                                         └─ Check DB
                                         
                            ◀──────────────── Response
                            {
                              success: true,
                              user: {
                                _id: "...",
                                name: "..."
                                role: "admin"
                              },
                              token: "..."
                            }

Frontend calls
login(userData)   
├─ Updates state
├─ Stores in localStorage
└─ Navbar re-renders

Signup Component   POST /auth/signup      
├─ name                                   
├─ email            ──────────────────▶   Create user
└─ password                               └─ Generate token
                                          
                            ◀──────────────── Response
                            Same as login
                            
Protected Routes   GET /api/admin/...   
├─ Sends token              ──────────▶   Verify token
│  in header                             └─ Check role
│                            
└─ Only if user   ◀──────────────────────── Return data
   has admin role                        (if authorized)
```

---

## Key Takeaways

1. **AuthContext** manages all auth state
2. **useAuth()** hook provides access to state/functions
3. **ProtectedRoute** checks role before showing pages
4. **Navbar** conditionally renders based on role
5. **localStorage** persists login across page refreshes
6. **Logout** completely clears all auth data
7. **Backend must return role** in API response
8. **Three navbar states:** Guest | User | Admin

---

This architecture provides a scalable, secure, and professional authentication system! 🚀
