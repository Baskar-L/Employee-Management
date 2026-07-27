import { FaXmark } from "react-icons/fa6";

import { menuConfig } from "./menuConfig";

import MenuItem from "./MenuItem";

const Sidebar = ({ setSidebarOpen }) => {

    return (

        <div className="w-64 h-screen bg-white shadow-md p-5">

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-2xl font-bold text-[#254593]">

                    Employee Management

                </h1>

                <button

                    className="md:hidden text-2xl"

                    onClick={() => setSidebarOpen(false)}

                >

                    <FaXmark />

                </button>

            </div>

            <div className="space-y-2">

                {

                    menuConfig.map((item) => (

                        <MenuItem

                            key={item.label}

                            item={item}

                        />

                    ))

                }

            </div>

        </div>

    );

};

export default Sidebar;