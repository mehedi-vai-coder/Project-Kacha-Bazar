import React, { use } from 'react';
import { AuthContext } from '../Context/AuthConext';

const useAuth = () => {
    const authInfo = use(AuthContext)
    return authInfo;
};

export default useAuth;