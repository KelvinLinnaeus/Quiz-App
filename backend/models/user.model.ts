import { Document, Schema, model } from "mongoose";

interface IUser extends Document {
  _doc?: any;
  email: string;
  password: string;
  username: string;
  isEmailVerified: boolean;
  role: string;
  userClass: string;
  plan: {
    planType: "Basic" | "Standard" | "Premium" | "None";
    dateActivated: string;
    amount: number;
  };
  courses: string[];
  profilePicture: string;
  otp?: string;
  otpExpires?: Date;
  gender?: "male" | "female";
  level?: string;
  affiliationId?: string;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    username: { type: String, required: true },
    isEmailVerified: { type: Boolean, default: false },
    role: {
      type: String,
      enum: ["General", "Student", "Teacher", "Parent", "SuperAdmin"],
      default: "General",
    },
    userClass: { type: String },
    plan: {
      planType: {
        type: String,
        enum: ["Basic", "Standard", "Premium", "None"],
        default: "None",
      },
      dateActivated: { type: String },
      amount: Number,
    },
    courses: [{ type: Schema.Types.ObjectId, ref: "Courses" }],
    profilePicture: {
      type: String,
      default:
        "https://t3.ftcdn.net/jpg/03/53/11/00/360_F_353110097_nbpmfn9iHlxef4EDIhXB1tdTD0lcWhG9.jpg",
    },
    otp: { type: String },
    otpExpires: { type: Date },
    gender: { type: String, enum: ["male", "female"] },
    level: { type: String },
    affiliationId: { type: String },
  },
  { timestamps: true }
);

const User = model("Users", userSchema);

export default User;
