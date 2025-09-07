# Firebase Authentication Setup

This project includes Firebase Authentication configuration without any UI components.

## Files Included

- `src/lib/firebase.ts` - Firebase configuration and initialization
- `src/contexts/AuthContext.tsx` - Authentication context provider
- `src/components/auth/ProtectedRoute.tsx` - Route protection wrapper

## Setup

1. Create a `.env.local` file with your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

2. Enable Authentication in Firebase Console
3. The AuthProvider is already integrated in the app layout

## Usage

### Using the Auth Context

```tsx
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { currentUser, login, logout, signup } = useAuth();
  
  // Use authentication methods
}
```

### Protecting Routes

```tsx
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

function ProtectedPage() {
  return (
    <ProtectedRoute>
      <div>Protected content</div>
    </ProtectedRoute>
  );
}
```

## Available Methods

- `login(email, password)` - Sign in with email/password
- `signup(email, password, displayName?)` - Create new account
- `logout()` - Sign out current user
- `resetPassword(email)` - Send password reset email
- `currentUser` - Current authenticated user
- `loading` - Authentication loading state
