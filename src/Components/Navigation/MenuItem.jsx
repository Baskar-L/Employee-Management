import { NavLink } from "react-router-dom";

const MenuItem = ({ item }) => {

    const Icon = item.icon;

    return (

        <NavLink
            to={item.path}
            className={({ isActive }) =>

                `flex items-center gap-3 p-3 rounded-lg transition

                ${
                    isActive
                        ? "bg-[#254593] text-white"
                        : "text-[#254593] hover:bg-gray-100"
                }`

            }
        >

            <Icon size={22} />

            <span>{item.label}</span>

        </NavLink>

    );

};

export default MenuItem;