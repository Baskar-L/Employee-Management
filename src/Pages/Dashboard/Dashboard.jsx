import { useEffect, useState } from "react";

import API from "../../api/axios";

import StatsCards from "../../Components/Dashboard/StatsCards";
import Analytics from "../../Components/Dashboard/Analytics";

const Dashboard = () => {

    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const fetchEmployees = async () => {

        try {

            setLoading(true);

           const res = await API.get("/employees/dashboard");

            setEmployees(res.data.employees);

        }

        catch (err) {

            setError(

                err.response?.data?.message ||

                "Something went wrong"

            );

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchEmployees();

    }, []);

    if (loading) {

        return (

            <div className="page-container">

                <h2 className="text-xl font-semibold">

                    Loading Dashboard...

                </h2>

            </div>

        );

    }

    if (error) {

        return (

            <div className="page-container">

                <h2 className="text-red-500">

                    {error}

                </h2>

            </div>

        );

    }

    return (

        <div className="page-container">

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold text-[#254593]">

                    Dashboard

                </h1>

            </div>

            <StatsCards employees={employees} />

            <div className="mt-8">

                <Analytics employees={employees} />

            </div>

            <div className="mt-8">

                <h2 className="text-xl font-semibold mb-4">

                    Recent Employees

                </h2>

                <div className="table-wrapper">

                    <table className="common-table">

                        <thead className="bg-white shadow-md">

                            <tr>

                                <th className="table-th">

                                    Name

                                </th>

                                <th className="table-th">

                                    Email

                                </th>

                                <th className="table-th">

                                    Department

                                </th>

                                <th className="table-th">

                                    Status

                                </th>

                                <th className="table-th">

                                    Joining Date

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                employees

                                    .slice(0, 5)

                                    .map((employee) => (

                                        <tr

                                            key={employee._id}

                                            className="table-row"

                                        >

                                            <td className="table-td">

                                                {employee.name}

                                            </td>

                                            <td className="table-td">

                                                {employee.email}

                                            </td>

                                            <td className="table-td">

                                                {employee.department}

                                            </td>

                                            <td className="table-td">

                                                <span
                                                    className={`px-3 py-1 rounded-full text-white text-xs ${employee.status === "Active"
                                                            ? "bg-green-500"
                                                            : "bg-red-500"
                                                        }`}
                                                >

                                                    {employee.status}

                                                </span>

                                            </td>

                                            <td className="table-td">

                                                {
                                                    new Date(
                                                        employee.joiningDate
                                                    ).toLocaleDateString("en-GB")
                                                }

                                            </td>

                                        </tr>

                                    ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};

export default Dashboard;