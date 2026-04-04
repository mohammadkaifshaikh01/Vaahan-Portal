import mongoose from "mongoose";

const customerRcSchema = new mongoose.Schema(
  {
    registrationNumber: { type: String, required: true, unique: true },
    chassisNumber: { type: String, required: true, unique: true },
    engineNumber: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    careOfName: { type: String, required: true },
    address: {
      type: String,
      required: true,
    },
    fuel: {
      type: String,
      enum: ["petrol", "diesel", "electric"],
      required: true,
    },
    registrationDate: {
      type: Date,
      default: Date.now,
    },
    expiryDate: {
      type: Date,
      default: function () {
        const dte = new Date();
        dte.setFullYear(dte.getFullYear() + 5); // +5 year
        return dte;
      },
    },
    makerName: {
      type: String,
      required: true,
      enum: [
        "bajaj motor company ltd",
        "tvs motor company ltd",
        "hero motor company ltd",
        "honda motor company ltd",
        "yamaha motor company ltd",
        "royal enfield motor company ltd",
      ],
    },
    modelName: {
      type: String,
      required: true,
    },
    colour: {
      type: String,
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

export const CustomerRc = mongoose.model("CustomerRc", customerRcSchema);
