import React, {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        sessionStorage.getItem("token") || null
    );

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const storedToken = sessionStorage.getItem("token");

        const storedUser = sessionStorage.getItem("user");

        if (storedToken) {

            setToken(storedToken);

        }

        if (storedUser) {

            setUser(JSON.parse(storedUser));

        }

        setLoading(false);

    }, []);

    const login = (userData, jwtToken) => {

        sessionStorage.setItem("token", jwtToken);

        sessionStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        setToken(jwtToken);

        setUser(userData);

    };

    const logout = () => {

        sessionStorage.removeItem("token");

        sessionStorage.removeItem("user");

        setUser(null);

        setToken(null);

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAuthenticated: !!token
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};

export const useAuthContext = () => {

    return useContext(AuthContext);

};

export default AuthContext;