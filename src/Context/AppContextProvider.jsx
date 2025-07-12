import { useContext, useState } from "react";
import { AppContext } from "./AppContext";
import { useNavigate } from "react-router-dom";


export const AppContextProvider = ({ children }) => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [isVendor, setIsVerdor] = useState(false)

    const value = {
        navigate, user, setUser, isVendor, setIsVerdor
    }
    return <AppContext value={value}>
        {children}
    </AppContext>
}

export const UseAppContext = () => {
    return useContext(AppContext)
}