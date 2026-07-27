import React, {
    useEffect,
    useState
} from "react";

import axios from "axios";

import { FaPlus } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";

import { BACKENDURL } from "../../App";

import Pagination from "../../Components/Helpers/Pagination";
import Modal from "../../Components/Helpers/Modal";

import AddandEditEmployee from "./AddandEditEmployee";
import ViewEmployee from "./ViewEmployee";

import { useToast } from "../../Components/Context/ToastContext";

const EmployeeList = () => {

    // ===============================
    // Employee List
    // ===============================

    const [employees, setEmployees] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [totalEmployees, setTotalEmployees] = useState(0);

    const [loading, setLoading] = useState(false);

    const [saving, setSaving] = useState(false);

    // ===============================
    // Search & Filters
    // ===============================

    const [search, setSearch] = useState("");

    const [department, setDepartment] = useState("");

    const [status, setStatus] = useState("");

    const [fromDate, setFromDate] = useState("");

    const [toDate, setToDate] = useState("");

    // ===============================
    // Pagination
    // ===============================

    const [page, setPage] = useState(1);

    const limit = 5;

    // ===============================
    // Modal States
    // ===============================

    const [addEditModal, setAddEditModal] =
        useState(false);

    const [viewModal, setViewModal] =
        useState(false);

    const [deleteModal, setDeleteModal] =
        useState(false);

    // ===============================
    // Edit Mode
    // ===============================

    const [isEdit, setIsEdit] =
        useState(false);

    const [selectedEmployee,
        setSelectedEmployee] =
        useState(null);

    const { showToast } = useToast();

    // ===============================
    // GET Employees
    // ===============================

    const getEmployees = async () => {

        try {

            setLoading(true);

            const res = await axios.get(

                `${BACKENDURL}/employees`,

                {

                    params: {

                        page,

                        limit,

                        search,

                        department,

                        status,

                        fromDate,

                        toDate

                    },

                    headers: {

                        Authorization:

                            `Bearer ${sessionStorage.getItem("token")}`

                    }

                }

            );

            setEmployees(

                res.data.employees || []

            );

            setTotalPages(res.data.totalPages);

            setTotalEmployees(res.data.totalEmployees);

        }

        catch (error) {

            console.log(error);

            showToast(

                "error",

                error.response?.data?.message ||

                "Unable to fetch employees"

            );

        }

        finally {

            setLoading(false);

        }

    };

    // ===============================
    // Refresh
    // ===============================

    useEffect(() => {

        getEmployees();

    }, [

        page,

        search,

        department,

        status,

        fromDate,

        toDate

    ]);

    // ===============================
    // View Employee
    // ===============================

    const handleView = (employee) => {

        setSelectedEmployee(employee);

        setViewModal(true);

    };

    // ===============================
    // Edit Employee
    // ===============================

    const handleEdit = (employee) => {

        setSelectedEmployee(employee);

        setIsEdit(true);

        setAddEditModal(true);

    };

    // ===============================
    // Add Employee
    // ===============================

    const handleAdd = () => {

        setSelectedEmployee(null);

        setIsEdit(false);

        setAddEditModal(true);

    };

    // ===============================
    // Delete Confirmation
    // ===============================

    const handleDeleteModal = (employee) => {

        setSelectedEmployee(employee);

        setDeleteModal(true);

    };

    // ===============================
    // Delete Employee
    // ===============================

    const handleDelete = async () => {

        if (!selectedEmployee) return;

        try {

            setSaving(true);

            await axios.delete(

                `${BACKENDURL}/employees/${selectedEmployee._id}`,

                {

                    headers: {

                        Authorization:

                            `Bearer ${sessionStorage.getItem("token")}`

                    }

                }

            );

            showToast(

                "success",

                "Employee Deleted Successfully"

            );

            setDeleteModal(false);

            getEmployees();

        }

        catch (error) {

            showToast(

                "error",

                error.response?.data?.message ||

                "Delete Failed"

            );

        }

        finally {

            setSaving(false);

        }

    };



    return (

        <>
            <div className="page-container">

                {/* HEADER */}

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                    <h1 className="text-2xl font-bold text-[#254593]">

                        Employee

                    </h1>

                </div>

                {/* FILTERS */}

                <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-5 mt-6">

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 flex-1">

                        {/* SEARCH */}

                        <div>

                            <label className="block text-sm font-medium mb-1">

                                Search

                            </label>

                            <input
                                type="search"
                                placeholder="Search Employee..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setPage(1);
                                }}
                                className="filter-input"
                            />

                        </div>

                        {/* FROM */}

                        <div>

                            <label className="block text-sm font-medium mb-1">

                                From

                            </label>

                            <input
                                type="date"
                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                                className="filter-input"
                            />

                        </div>

                        {/* TO */}

                        <div>

                            <label className="block text-sm font-medium mb-1">

                                To

                            </label>

                            <input
                                type="date"
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                                className="filter-input"
                            />

                        </div>

                        {/* DEPARTMENT */}

                        <div>

                            <label className="block text-sm font-medium mb-1">

                                Department

                            </label>

                            <input
                                type="text"
                                placeholder="Department"
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                className="filter-input"
                            />

                        </div>

                        {/* STATUS */}

                        <div>

                            <label className="block text-sm font-medium mb-1">

                                Status

                            </label>

                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="filter-input"
                            >

                                <option value="">

                                    All

                                </option>

                                <option value="Active">

                                    Active

                                </option>

                                <option value="Inactive">

                                    Inactive

                                </option>

                            </select>

                        </div>

                    </div>

                    {/* ADD */}

                    <div className="flex w-full xl:w-auto">

                        <button
                            onClick={handleAdd}
                            className="primary-btn w-full xl:w-auto"
                        >

                            <FaPlus />

                            Add Employee

                        </button>

                    </div>

                </div>

                {/* TABLE */}

                <div className="table-wrapper mt-6">

                    <table className="common-table">

                        <thead className="bg-white shadow-md">

                            <tr>

                                <th className="table-th">

                                    S.No

                                </th>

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

                                    Designation

                                </th>

                                <th className="table-th">

                                    Status

                                </th>

                                <th className="table-th">

                                    Joining Date

                                </th>

                                <th className="table-th text-center">

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="table-td text-center py-10"
                                    >

                                        Loading...

                                    </td>

                                </tr>

                            ) : employees.length > 0 ? (

                                employees.map((item, index) => (

                                    <tr
                                        key={item._id}
                                        className="table-row"
                                    >

                                        <td className="table-td">

                                            {(page - 1) * limit + index + 1}

                                        </td>

                                        <td className="table-td">

                                            {item.name}

                                        </td>

                                        <td className="table-td">

                                            {item.email}

                                        </td>

                                        <td className="table-td">

                                            {item.department}

                                        </td>

                                        <td className="table-td">

                                            {item.designation}

                                        </td>

                                        <td className="table-td">

                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === "Active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >

                                                {item.status}

                                            </span>

                                        </td>

                                        <td className="table-td">

                                            {new Date(item.joiningDate).toLocaleDateString("en-GB")}

                                        </td>

                                        <td className="table-td">

                                            <div className="flex items-center justify-center gap-3">

                                                <button
                                                    onClick={() => handleView(item)}
                                                >

                                                    <FaEye className="text-[#254593] text-lg hover:scale-110 transition" title="View" />

                                                </button>

                                                <button
                                                    onClick={() => handleEdit(item)}
                                                >

                                                    <CiEdit className="text-green-600 text-xl hover:scale-110 transition"  title="Edit"/>

                                                </button>

                                                <button
                                                    onClick={() => handleDeleteModal(item)}
                                                >

                                                    <MdDelete className="text-red-600 text-xl hover:scale-110 transition" title="Delete" />

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center py-10 text-gray-500"
                                    >

                                        No Employees Found

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                    <Pagination
                        page={page}
                        totalPages={totalPages}
                        onPageChange={setPage}
                    />

                </div>
            </div>

            {/* ADD & EDIT EMPLOYEE */}

            <AddandEditEmployee

                isOpen={addEditModal}

                onClose={() => {

                    setAddEditModal(false);

                    setSelectedEmployee(null);

                    setIsEdit(false);

                }}

                isEdit={isEdit}

                employee={selectedEmployee}

                getEmployees={getEmployees}

            />


            <ViewEmployee

                isOpen={viewModal}

                onClose={() => {

                    setViewModal(false);

                    setSelectedEmployee(null);

                }}

                employee={selectedEmployee}

            />

            <Modal
                isOpen={deleteModal}
                onClose={() => setDeleteModal(false)}
                title="Delete Employee"
                size="sm"
            >
                {selectedEmployee && (

                    <div className="space-y-2 mb-5">

                        <p>
                            <span className="font-semibold">Name :</span>{" "}
                            {selectedEmployee.name}
                        </p>

                        <p>
                            <span className="font-semibold">Email :</span>{" "}
                            {selectedEmployee.email}
                        </p>

                        <p>
                            <span className="font-semibold">Department :</span>{" "}
                            {selectedEmployee.department}
                        </p>

                        <p>
                            <span className="font-semibold">Designation :</span>{" "}
                            {selectedEmployee.designation}
                        </p>

                        <p>
                            <span className="font-semibold">Status :</span>{" "}
                            {selectedEmployee.status}
                        </p>

                        <p>
                            <span className="font-semibold">Joining Date :</span>{" "}
                            {new Date(selectedEmployee.joiningDate).toLocaleDateString("en-GB")}
                        </p>

                    </div>

                )}

                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-5">

                    <p className="text-red-600 font-medium">

                        Are you sure you want to delete this employee?

                    </p>

                </div>

                <div className="flex justify-end gap-3">



                    <button
                        onClick={handleDelete}
                        disabled={saving}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                    >
                        {saving ? "Deleting..." : "Delete"}
                    </button>

                </div>

            </Modal>
        </>
    );

};

export default EmployeeList;