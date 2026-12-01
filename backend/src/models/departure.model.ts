import { Schema, model } from "mongoose";
import { DEPARTURE_STATUS } from "../constants";

const departureSchema = new Schema(
  {
    package: { type: Schema.Types.ObjectId, ref: "TourPackage", required: true },
    agency: { type: Schema.Types.ObjectId, ref: "Agency", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalSeats: { type: Number, required: true, min: 1 },
    availableSeats: { type: Number, required: true, min: 0 },
    pricePerPerson: { type: Number, required: true, min: 1 }, // minor units
    currency: { type: String, required: true, default: "BDT" },
    status: { type: String, enum: DEPARTURE_STATUS, default: "scheduled", required: true },
  },
  { timestamps: true },
);
departureSchema.index({ package: 1, startDate: 1 });
departureSchema.index({ agency: 1, startDate: -1 });
departureSchema.index({ status: 1, startDate: 1 });

export const Departure = model("Departure", departureSchema);

export default Departure;
