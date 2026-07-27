


import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./Components/Context/AuthContext";
import { ToastProvider } from "./Components/Context/ToastContext";

import ProtectedRoutes from "./Components/ProtectedRoutes/ProtectedRoutes";

import MainLayout from "./Components/Layout/MainLayout";

import ScrollToTop from "./Components/Helpers/ScrollToTop";
import AuthSessionManager from "./Components/Helpers/AuthSessionManager";
import SessionExpired from "./Components/Helpers/SessionExpired";

import Login from "./Pages/Auth/Login";

import Dashboard from "./Pages/Dashboard/Dashboard";

import EmployeeList from "./Pages/Employees/EmployeeList";



export const BACKENDURL =
    import.meta.env.VITE_BACKEND_API_URL;

function App() {

    const [sessionExpired, setSessionExpired] =
        React.useState(false);

    const handleSessionTimeout = () => {

        setSessionExpired(true);

        setTimeout(() => {

            sessionStorage.clear();

            window.location.href = "/login";

        }, 3000);

    };

    React.useEffect(() => {

        const handleTokenExpired = () => {

            setSessionExpired(true);

            setTimeout(() => {

                sessionStorage.clear();

                window.location.href = "/login";

            }, 3000);

        };

        window.addEventListener(
            "tokenExpired",
            handleTokenExpired
        );

        return () => {

            window.removeEventListener(
                "tokenExpired",
                handleTokenExpired
            );

        };

    }, []);

    return (

        <AuthProvider>

            <ToastProvider>

                <AuthSessionManager
                    onSessionExpired={handleSessionTimeout}
                />

                <SessionExpired
                    isOpen={sessionExpired}
                />

                <ScrollToTop />

                <Routes>

                    <Route
                        path="/"
                        element={<Navigate to="/login" />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoutes>

                                <MainLayout>

                                    <Dashboard />

                                </MainLayout>

                            </ProtectedRoutes>
                        }
                    />

                    <Route
                        path="/employees"
                        element={
                            <ProtectedRoutes>

                                <MainLayout>

                                    <EmployeeList />

                                </MainLayout>

                            </ProtectedRoutes>
                        }
                    />

            

                </Routes>

            </ToastProvider>

        </AuthProvider>

    );

}

export default App;