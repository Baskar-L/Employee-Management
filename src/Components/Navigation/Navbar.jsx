import { useEffect, useRef, useState } from "react";

import { FaBars, FaUserCircle } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import Modal from "../Helpers/Modal";

import useAuth from "../../Hooks/useAuth";
import { useToast } from "../Context/ToastContext";

const Navbar = ({ setSidebarOpen }) => {

    const navigate = useNavigate();
    const { showToast } = useToast();
    const menuRef = useRef(null);

    const { user, logout } = useAuth();

    const [openMenu, setOpenMenu] = useState(false);

    const [logoutModal, setLogoutModal] = useState(false);

    const handleLogout = () => {

        showToast("success", "Logged out successfully");

        setLogoutModal(false);

        setTimeout(() => {
            logout();
            navigate("/login");
        }, 500);

    };


    useEffect(() => {

        const handleClickOutside = (event) => {

            if (
                menuRef.current &&
                !menuRef.current.contains(event.target)
            ) {
                setOpenMenu(false);
            }

        };

        document.addEventListener("mousedown", handleClickOutside);

        return () =>
            document.removeEventListener("mousedown", handleClickOutside);

    }, []);

    return (

        <>

            <div className="flex justify-between items-center px-5 h-full">

                <button

                    onClick={() => setSidebarOpen(true)}

                    className="md:hidden text-2xl text-[#254593]"

                >

                    <FaBars />

                </button>

                <div className="ml-auto relative "  ref={menuRef}>

                    <button

                        onClick={() => setOpenMenu(!openMenu)}

                        className="text-3xl text-[#254593]"

                    >

                        <FaUserCircle />

                    </button>

                    {

                        openMenu &&

                        <div className="absolute right-0 mt-3 w-56 bg-white rounded-lg shadow-lg border">

                            <div className="p-4 border-b">

                                <p className="font-semibold">

                                    {user?.name}

                                </p>

                                <p className="text-sm text-gray-500">

                                    {user?.email}

                                </p>

                            </div>

                            <button

                                onClick={() => {

                                    setOpenMenu(false);

                                    setLogoutModal(true);

                                }}

                                className="w-full text-left px-4 py-3 hover:bg-gray-100 text-red-500"

                            >

                                Logout

                            </button>

                        </div>

                    }

                </div>

            </div>

            <Modal

                isOpen={logoutModal}

                onClose={() => setLogoutModal(false)}

                title="Logout"

                size="sm"

            >

                <p>

                    Are you sure you want to logout?

                </p>

                <div className="flex justify-end gap-3 mt-5">

            

                    <button

                        className="primary-btn"

                        onClick={handleLogout}

                    >

                        Logout

                    </button>

                </div>

            </Modal>

        </>

    );

};

export default Navbar;