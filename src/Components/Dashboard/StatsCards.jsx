import {
    FaUsers,
    FaUserCheck,
    FaUserTimes,
    FaBuilding
} from "react-icons/fa";


const StatsCards = ({ employees }) => {

    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
        employee => employee.status === "Active"
    ).length;

    const inactiveEmployees = employees.filter(
        employee => employee.status === "Inactive"
    ).length;

    const departments = [
        ...new Set(
            employees.map(employee => employee.department)
        )
    ].length;
    const cards = [

        {
            title: "Total Employees",
            value: totalEmployees,
            icon: <FaUsers className="text-3xl text-[#254593]" />
        },

        {
            title: "Active Employees",
            value: activeEmployees,
            icon: <FaUserCheck className="text-3xl text-green-600" />
        },

        {
            title: "Inactive Employees",
            value: inactiveEmployees,
            icon: <FaUserTimes className="text-3xl text-red-600" />
        },

        {
            title: "Departments",
            value: departments,
            icon: <FaBuilding className="text-3xl text-yellow-500" />
        }

    ];

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            {

                cards.map((card, index) => (

                    <div
                        key={index}
                        className="bg-white shadow-lg rounded-2xl p-5 border border-gray-100 hover:shadow-xl transition duration-300"
                    >

                        <div className="flex justify-between items-start">

                            <div>

                                <h2 className="text-gray-500 text-sm">

                                    {card.title}

                                </h2>

                                <h1 className="text-3xl font-bold text-[#254593] mt-3">

                                    {card.value}

                                </h1>

                            </div>

                            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">

                                {card.icon}

                            </div>

                        </div>

                    </div>

                ))

            }

        </div>

    );

};

export default StatsCards;