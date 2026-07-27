import React,
{
    useEffect,
    useState
} from "react";

import axios from "axios";

import {
    BACKENDURL
} from "../../App";

import { useToast } from "../../Components/Context/ToastContext";
import Modal from "../../Components/Helpers/Modal";

const AddandEditEmployee = ({

    isOpen,

    onClose,

    isEdit = false,

    employee = null,

    getEmployees

}) => {



    const [saving, setSaving] =
        useState(false);

const { showToast } = useToast();

    // ===========================
    // Form State
    // ===========================

    const [formData, setFormData] =
        useState({

            name: "",

            email: "",

            department: "",

            designation: "",

            status: "Active",

            joiningDate: ""

        });

    // ===========================
    // Edit Mode
    // ===========================

    useEffect(() => {

        if (isEdit && employee) {

            setFormData({

                name:
                    employee.name || "",

                email:
                    employee.email || "",

                department:
                    employee.department || "",

                designation:
                    employee.designation || "",

                status:
                    employee.status || "Active",

                joiningDate:
                    employee.joiningDate
                        ?.substring(0, 10) || ""

            });

        }

        else {

            resetForm();

        }

    }, [

        employee,

        isEdit,

        isOpen

    ]);

    // ===========================
    // Handle Change
    // ===========================

    const handleChange = (e) => {

        const {

            name,

            value

        } = e.target;

        setFormData({

            ...formData,

            [name]: value

        });

    };

    // ===========================
    // Reset Form
    // ===========================

    const resetForm = () => {

        setFormData({

            name: "",

            email: "",

            department: "",

            designation: "",

            status: "Active",

            joiningDate: ""

        });

    };

    // ===========================
    // Validation
    // ===========================

    const validate = () => {

        if (

            !formData.name ||

            !formData.email ||

            !formData.department ||

            !formData.designation ||

            !formData.joiningDate

        ) {

            showToast(

                "error",

                "All fields are required"

            );

            return false;

        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (

            !emailRegex.test(

                formData.email

            )

        ) {

            showToast(

                "error",

                "Invalid Email"

            );

            return false;

        }

        return true;

    };

    // ===========================
    // Save Employee
    // ===========================

    const handleSubmit =
        async () => {

            if (!validate()) return;

            try {

                setSaving(true);

                const config = {

                    headers: {

                        Authorization:

                            `Bearer ${sessionStorage.getItem("token")}`

                    }

                };

                let res;

                if (isEdit) {

                    res =
                        await axios.put(

                            `${BACKENDURL}/employees/${employee._id}`,

                            formData,

                            config

                        );

                }

                else {

                    res =
                        await axios.post(

                            `${BACKENDURL}/employees`,

                            formData,

                            config

                        );

                }

                showToast(

                    "success",

                    res.data.message

                );

                getEmployees();

                setTimeout(() => {

                    onClose();

                    resetForm();

                }, 600);

            }

            catch (error) {

                showToast(

                    "error",

                    error.response?.data?.message ||

                    "Something went wrong"

                );

            }

            finally {

                setSaving(false);

            }

        };


        return (

    <>

        <Modal
            isOpen={isOpen}
            onClose={() => {

                resetForm();

                onClose();

            }}
            title={
                isEdit
                    ? "Edit Employee"
                    : "Add Employee"
            }
            size="md"
        >

            <div className="modal-grid">

                {/* NAME */}

                <div>

                    <label className="block text-sm font-medium mb-1">

                        Name

                    </label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input-box"
                        placeholder="Enter Employee Name"
                    />

                </div>

                {/* EMAIL */}

                <div>

                    <label className="block text-sm font-medium mb-1">

                        Email

                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input-box"
                        placeholder="Enter Email"
                    />

                </div>

                {/* DEPARTMENT */}

                <div>

                    <label className="block text-sm font-medium mb-1">

                        Department

                    </label>

                    <input
                        type="text"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="input-box"
                        placeholder="Enter Department"
                    />

                </div>

                {/* DESIGNATION */}

                <div>

                    <label className="block text-sm font-medium mb-1">

                        Designation

                    </label>

                    <input
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        className="input-box"
                        placeholder="Enter Designation"
                    />

                </div>

                {/* STATUS */}

                <div>

                    <label className="block text-sm font-medium mb-1">

                        Status

                    </label>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="input-box"
                    >

                        <option value="Active">

                            Active

                        </option>

                        <option value="Inactive">

                            Inactive

                        </option>

                    </select>

                </div>

                {/* JOINING DATE */}

                <div>

                    <label className="block text-sm font-medium mb-1">

                        Joining Date

                    </label>

                    <input
                        type="date"
                        name="joiningDate"
                        value={formData.joiningDate}
                        onChange={handleChange}
                        className="input-box"
                    />

                </div>

            </div>

            {/* BUTTON */}

            <div className="mt-6 flex justify-end">

                <button
                    onClick={handleSubmit}
                    disabled={saving}
                    className={`primary-btn ${saving ? "opacity-60 cursor-not-allowed" : ""}`}
                >

                    {

                        saving

                            ?

                            "Saving..."

                            :

                            isEdit

                                ?

                                "Update Employee"

                                :

                                "Save Employee"

                    }

                </button>

            </div>

        </Modal>



    </>

);

};

export default AddandEditEmployee;