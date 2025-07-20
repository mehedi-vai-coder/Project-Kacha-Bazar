import { useEffect, useState } from "react";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signOut, onAuthStateChanged, updateProfile, signInWithPopup, } from "firebase/auth";
import app from "../firebase/firebase.config";
import { AuthContext } from "./AuthConext";


const auth = getAuth(app);
const Provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState({});




    // Register
    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // Login
    const signIn = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    // Google Login
    const googleLogin = () => {
        return signInWithPopup(auth, Provider);
    }

    // Update userProfile
    const updateUserInfo = profileInfo => {
        return updateProfile(auth.currentUser, profileInfo)
    }

    // Logout
    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    };

    // On Auth State Change
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, CurrentUser => {
            setUser(CurrentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const authInfo = {
        user, loading, createUser, signIn, logOut, setSearchQuery, searchQuery, updateUserInfo, googleLogin
    };

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;
