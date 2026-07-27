import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String
    },

    email: {
      type: String,
      unique: true
    },

    department: {
      type: String
    },

    designation: {
      type: String
    },

    status: {
      type: String
    },

    joiningDate: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;