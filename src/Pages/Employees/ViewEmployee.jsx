import React from "react";

import Modal from "../../Components/Helpers/Modal";

const ViewEmployee = ({
    isOpen,
    onClose,
    employee
}) => {

    if (!employee) return null;

    return (

        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Employee Details"
            size="md"
        >

            <div className="space-y-5">

                {/* Profile */}

                <div className="flex items-center justify-center">

                    <div
                        className="
                            w-20
                            h-20
                            rounded-full
                            bg-[#254593]
                            text-white
                            flex
                            items-center
                            justify-center
                            text-3xl
                            font-bold
                        "
                    >

                        {employee.name?.charAt(0).toUpperCase()}

                    </div>

                </div>

                {/* Details */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div>

                        <label className="text-sm text-gray-500">

                            Name

                        </label>

                        <div className="input-box bg-gray-100">

                            {employee.name}

                        </div>

                    </div>

                    <div>

                        <label className="text-sm text-gray-500">

                            Email

                        </label>

                        <div className="input-box bg-gray-100">

                            {employee.email}

                        </div>

                    </div>

                    <div>

                        <label className="text-sm text-gray-500">

                            Department

                        </label>

                        <div className="input-box bg-gray-100">

                            {employee.department}

                        </div>

                    </div>

                    <div>

                        <label className="text-sm text-gray-500">

                            Designation

                        </label>

                        <div className="input-box bg-gray-100">

                            {employee.designation}

                        </div>

                    </div>

                    <div>

                        <label className="text-sm text-gray-500">

                            Joining Date

                        </label>

                        <div className="input-box bg-gray-100">

                            {employee.joiningDate
                                ? new Date(
                                    employee.joiningDate
                                ).toLocaleDateString("en-GB")
                                : "-"
                            }

                        </div>

                    </div>

                    <div>

                        <label className="text-sm text-gray-500">

                            Status

                        </label>

                        <div className="mt-2">

                            <span
                                className={`
                                    px-4
                                    py-2
                                    rounded-full
                                    text-sm
                                    font-semibold
                                    text-white

                                    ${employee.status === "Active"
                                        ? "bg-green-500"
                                        : "bg-red-500"
                                    }
                                `}
                            >

                                {employee.status}

                            </span>

                        </div>

                    </div>

                </div>

                {/* Footer */}

                <div className="flex justify-end pt-4 border-t">

                    <button
                        onClick={onClose}
                        className="primary-btn"
                    >

                        Close

                    </button>

                </div>

            </div>

        </Modal>

    );

};

export default ViewEmployee;