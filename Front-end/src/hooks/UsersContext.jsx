import PropTypes from "prop-types";
import { useEffect, createContext, useState, useContext } from "react";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(null);
    const [token, setToken] = useState(null); 

    const putUserData = (userData, userToken) => {
        setUserInfo(userData);
        setToken(userToken);

        localStorage.setItem("Usuario:userData", JSON.stringify(userData));
        localStorage.setItem("Usuario:token", userToken);
    };

    const logout = () => {
        localStorage.removeItem("Usuario:userData");
        localStorage.removeItem("Usuario:token");
        setUserInfo(null);
        setToken(null);
    };

    useEffect(() => {
        const userInfoLocalStorage = localStorage.getItem("Usuario:userData");
        const tokenLocalStorage = localStorage.getItem("Usuario:token");
    
        if (userInfoLocalStorage && !userInfo) {
            setUserInfo(JSON.parse(userInfoLocalStorage));
        }
        if (tokenLocalStorage && !token) {
            setToken(tokenLocalStorage);
        }
    }, [userInfo, token]);    

    return (
        <UserContext.Provider value={{ user: userInfo, token, putUserData, logout }}>
            {children}
        </UserContext.Provider>
    );
};

UserProvider.propTypes = {
    children: PropTypes.node,
};

export const useUser = () => {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error("O UserProvider precisa estar dentro de um <Router>.");
    }

    return context;
};