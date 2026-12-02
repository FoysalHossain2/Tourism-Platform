import { Schema, model } from "mongoose";

const accommodationSchema = new Schema(
  {
    // Parent tourist place
    place: {
      type: Schema.Types.ObjectId,
      ref: "Place",
      required: true,
      index: true,
    },

    // Accommodation owner
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    type: {
      type: String,
      required: true,
      enum: ["hotel", "resort", "homestay", "guesthouse", "other"],
    },

    description: {
      type: String,
      maxlength: 2000,
      trim: true,
    },

    address: {
      country: {
        type: String,
        required: true,
      },

      city: {
        type: String,
        required: true,
      },

      formattedAddress: {
        type: String,
        required: true,
      },
    },

    // Accommodation's own map location
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },

      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator: function (coordinates: number[]) {
            if (!Array.isArray(coordinates) || coordinates.length !== 2) return false;

            const [longitude, latitude] = coordinates;

            return (
              longitude >= -180 &&
              longitude <= 180 &&
              latitude >= -90 &&
              latitude <= 90
            );
          },
          message: "Invalid longitude or latitude",
        },
      },
    },

    images: {
      type: [String],
      default: [],
    },

    // Optional price per night
    pricePerNight: {
      type: Number,
      min: 0,
    },

    currency: {
      type: String,
      default: "BDT",
    },

    contactNumber: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "published", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

accommodationSchema.index({
  location: "2dsphere",
});

export const Accommodation = model("Accommodation", accommodationSchema);

export default Accommodation;
