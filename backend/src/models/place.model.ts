import { Schema, model } from "mongoose";

const placeSchema = new Schema(
  {
    // Agency or user who created this place
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Basic information
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    bio: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },

    // Tourist place category
    category: {
      type: String,
      required: true,
      enum: [
        "beach",
        "nature",
        "hill",
        "historical",
        "waterfall",
        "lake",
        "religious",
        "forest",
        "other",
      ],
    },

    // Images: 1 required cover image + 5 to 10 gallery images
    coverImage: {
      type: String,
      required: true,
    },

    gallery: {
      type: [String],
      required: true,
      validate: {
        validator: function (images: string[]) {
          return Array.isArray(images) && images.length >= 5 && images.length <= 10;
        },
        message: "Place must have at least 5 gallery images and at most 10 images",
      },
    },

    // Full address
    address: {
      country: {
        type: String,
        required: true,
        trim: true,
      },

      state: {
        type: String,
        trim: true,
      },

      city: {
        type: String,
        required: true,
        trim: true,
      },

      street: {
        type: String,
        trim: true,
      },

      postalCode: {
        type: String,
        trim: true,
      },

      formattedAddress: {
        type: String,
        required: true,
        trim: true,
      },
    },

    // Map location
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },

      // GeoJSON: [longitude, latitude]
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

    // How the location was selected
    locationSource: {
      type: String,
      enum: ["device", "map", "address"],
      default: "map",
    },

    // Additional information
    tags: {
      type: [String],
      default: [],
    },

    // Nearby accommodation references
    nearbyAccommodations: [
      {
        type: Schema.Types.ObjectId,
        ref: "Accommodation",
      },
    ],

    // Publishing status
    status: {
      type: String,
      enum: ["draft", "pending", "published", "rejected"],
      default: "pending",
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

// Geospatial index for nearby places
placeSchema.index({
  location: "2dsphere",
});

export const Place = model("Place", placeSchema);

export default Place;
