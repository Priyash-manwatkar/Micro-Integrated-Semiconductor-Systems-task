import mongoose from "mongoose";

const investorPreferenceSchema =
  new mongoose.Schema(
    {
      investor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
      },

      riskAppetite: {
        type: String,
        enum: [
          "Low",
          "Medium",
          "High"
        ],
        required: true
      },

      preferredIndustries: [
        {
          type: String
        }
      ],

      minBudget: {
        type: Number,
        required: true
      },

      maxBudget: {
        type: Number,
        required: true
      }
    },
    {
      timestamps: true
    }
  );

export default mongoose.model(
  "InvestorPreference",
  investorPreferenceSchema
);