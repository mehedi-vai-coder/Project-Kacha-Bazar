import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthConext';

const useAuth = () => {
    const authInfo = useContext(AuthContext)
    return authInfo;
};

export default useAuth;