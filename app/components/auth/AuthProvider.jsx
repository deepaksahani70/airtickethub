// "use client";

// import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
// import AuthModal from "./AuthModal";


// const AuthContext = createContext(null);
// const STORAGE_KEY = "airtickethub-user";

// export const useAuth = () => {
//     const context = useContext(AuthContext);
//     if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
//     return context;
// };

// const AuthProvider = ({ children }) => {
//     const [user, setUser] = useState(null);
//     const [open, setOpen] = useState(false);
//     const afterLogin = useRef(null);
//     const userRef = useRef(null); // latest user, readable inside callbacks

//     // restore the saved user after the first render (avoids hydration mismatch)
//     useEffect(() => {
//         try {
//             const saved = localStorage.getItem(STORAGE_KEY);
//             if (saved) {
//                 userRef.current = JSON.parse(saved);
//                 setUser(userRef.current);
//             }
//         } catch {
//             /* storage blocked - user simply stays logged out */
//         }
//     }, []);

//     const openAuth = useCallback((onSuccess) => {
//         afterLogin.current = typeof onSuccess === "function" ? onSuccess : null;
//         setOpen(true);
//     }, []);

//     const handleAuthenticated = useCallback((nextUser) => {
//         userRef.current = nextUser;
//         setUser(nextUser);
//         try {
//             localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
//         } catch {
//             /* ignore */
//         }
//     }, []);

//     const handleClose = useCallback((value) => {
//         setOpen(value);
//         if (!value && afterLogin.current) {
//             // run the callback only if the user is logged in by now
//             const run = afterLogin.current;
//             afterLogin.current = null;
//             if (userRef.current) setTimeout(run, 0);
//         }
//     }, []);

//     const logout = useCallback(() => {
//         userRef.current = null;
//         setUser(null);
//         try {
//             localStorage.removeItem(STORAGE_KEY);
//         } catch {
//             /* ignore */
//         }
//     }, []);

//     const value = useMemo(() => ({ user, openAuth, logout }), [user, openAuth, logout]);

//     return (
//         <AuthContext.Provider value={value}>
//             {children}
//             <AuthModal open={open} onOpenChange={handleClose} onAuthenticated={handleAuthenticated} />
//         </AuthContext.Provider>
//     );
// };

// export default AuthProvider;



"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import AuthModal from "./AuthModal";

/*
  Login state + the "Login or Create an account" modal, available everywhere.

  Wrap the site ONCE (app/(website)/layout.jsx), then in any client component:
      const { user, ready, openAuth, logout, updateUser } = useAuth();
      openAuth();                              // open the modal
      openAuth(() => router.push("/checkout")) // optional: run something after login
*/
const AuthContext = createContext(null);
const STORAGE_KEY = "airtickethub-user";

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
    return context;
};

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [open, setOpen] = useState(false);
    const [ready, setReady] = useState(false); // true once the saved user has been read (avoids a login-prompt flash)
    const afterLogin = useRef(null);
    const userRef = useRef(null); // latest user, readable inside callbacks

    // restore the saved user after the first render (avoids hydration mismatch)
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                userRef.current = JSON.parse(saved);
                setUser(userRef.current);
            }
        } catch {
            /* storage blocked - user simply stays logged out */
        }
        setReady(true);
    }, []);

    const openAuth = useCallback((onSuccess) => {
        afterLogin.current = typeof onSuccess === "function" ? onSuccess : null;
        setOpen(true);
    }, []);

    const handleAuthenticated = useCallback((nextUser) => {
        userRef.current = nextUser;
        setUser(nextUser);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
        } catch {
            /* ignore */
        }
    }, []);

    const handleClose = useCallback((value) => {
        setOpen(value);
        if (!value && afterLogin.current) {
            // run the callback only if the user is logged in by now
            const run = afterLogin.current;
            afterLogin.current = null;
            if (userRef.current) setTimeout(run, 0);
        }
    }, []);

    // merge new fields into the saved user (profile edits, avatar, preferences)
    const updateUser = useCallback((patch) => {
        const next = { ...userRef.current, ...patch };
        userRef.current = next;
        setUser(next);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
            /* ignore */
        }
    }, []);

    const logout = useCallback(() => {
        userRef.current = null;
        setUser(null);
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch {
            /* ignore */
        }
    }, []);

    const value = useMemo(() => ({ user, ready, openAuth, logout, updateUser }), [user, ready, openAuth, logout, updateUser]);

    return (
        <AuthContext.Provider value={value}>
            {children}
            <AuthModal open={open} onOpenChange={handleClose} onAuthenticated={handleAuthenticated} />
        </AuthContext.Provider>
    );
};

export default AuthProvider;