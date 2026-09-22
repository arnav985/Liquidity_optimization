import React, { useEffect } from 'react';
import { ClerkProvider, useAuth, UserButton, SignedIn, SignedOut, SignInButton } from '@clerk/clerk-react';
import { setAuthTokenGetter } from '../services/api';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function TokenInterceptorInitializer({ children }) {
  const { getToken } = useAuth();

  useEffect(() => {
    setAuthTokenGetter(getToken);
  }, [getToken]);

  return <>{children}</>;
}

export function ClerkAuthProvider({ children }) {
  if (!PUBLISHABLE_KEY) {
    return (
      <div className="clerk-fallback">
        {children}
      </div>
    );
  }

  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <TokenInterceptorInitializer>
        {children}
      </TokenInterceptorInitializer>
    </ClerkProvider>
  );
}

export function UserProfileHeader() {
  if (!PUBLISHABLE_KEY) {
    return (
      <div style={{ fontSize: '12px', color: '#b9c9dc' }}>
        Development Mode (Clerk key optional)
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <SignedIn>
        <UserButton showName />
      </SignedIn>
      <SignedOut>
        <SignInButton mode="modal">
          <button className="secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>Sign In</button>
        </SignInButton>
      </SignedOut>
    </div>
  );
}
