import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    profileImage: {
      type: String,
      default: "",
    },
    coverImage: {
      type: String,
      default: "",
    },
    headline: {
      type: String,
      default: "",
    },
    skills: {
      type: [String],
      default: [],
    },
    education: {
      type: [
        {
          college: { type: String },
          degree: { type: String },
          fieldOfStudy: { type: String }, // ✅ corrected spelling
        },
      ],
      default: [],
    },
    location: {
      type: String,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },
    experience: {
      type: [
        {
          title: { type: String },
          company: { type: String },
          description: { type: String }, // ✅ corrected spelling
        },
      ],
      default: [],
    },
    connections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // ✅ refers to same User model
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
