import React, { useEffect, useState } from "react";
import axios from "axios";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

import { BACKENDURL } from "../../App";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement
);

const Analytics = () => {

    const [employees, setEmployees] = useState([]);

    useEffect(() => {

        getEmployees();

    }, []);

    const getEmployees = async () => {

        try {

            const res = await axios.get(

                `${BACKENDURL}/employees`,

                {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem("token")}`
                    }
                }

            );

            setEmployees(res.data.employees || []);

        }

        catch (err) {

            console.log(err);

        }

    };

    // ============================
    // Department Count
    // ============================

    const departmentCount = {};

    employees.forEach((emp) => {

        departmentCount[emp.department] =
            (departmentCount[emp.department] || 0) + 1;

    });

    const departmentData = {

        labels: Object.keys(departmentCount),

        datasets: [

            {

                label: "Employees",

                data: Object.values(departmentCount),

                backgroundColor: [

                    "#3B82F6",
                    "#10B981",
                    "#F59E0B",
                    "#EF4444",
                    "#8B5CF6",
                    "#14B8A6"

                ]

            }

        ]

    };

    // ============================
    // Status Count
    // ============================

    const activeCount = employees.filter(

        emp => emp.status === "Active"

    ).length;

    const inactiveCount = employees.filter(

        emp => emp.status === "Inactive"

    ).length;

    const statusData = {

        labels: [

            "Active",

            "Inactive"

        ],

        datasets: [

            {

                label: "Employees",

                data: [

                    activeCount,

                    inactiveCount

                ],

                backgroundColor: [

                    "#22C55E",

                    "#EF4444"

                ]

            }

        ]

    };

    // ============================
// Chart Options
// ============================

const barOptions = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

        legend: {

            position: "top",

        },

    },

    scales: {

        y: {

            beginAtZero: true,

            ticks: {

                stepSize: 1

            }

        }

    }

};

const pieOptions = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

        legend: {

            position: "bottom",

        },

    }

};

return (

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Department Chart */}

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5">

            <h2 className="text-lg font-semibold text-[#254593] mb-4">

                Department Wise Employees

            </h2>

            <div className="h-64">

                <Bar
                    data={departmentData}
                    options={barOptions}
                />

            </div>

        </div>

        {/* Employee Status */}

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5">

            <h2 className="text-lg font-semibold text-[#254593] mb-4">

                Employee Status

            </h2>

            <div className="h-64 w-64 mx-auto">

                <Pie
                    data={statusData}
                    options={pieOptions}
                />

            </div>

        </div>

    </div>

);
};

export default Analytics;