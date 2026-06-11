import mongoose from "mongoose";

const investmentSchema = new mongoose.Schema(
  {
    investor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    deal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Deal",
      required: true,
      index: true
    },

    amount: {
      type: Number,
      required: true,
      min: 1
    },

    roiAtInvestment: {
      type: Number
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Completed",
        "Cancelled"
      ],
      default: "Completed"
    }
  },
  {
    timestamps: true
  }
);

/*
|--------------------------------------------------------------------------
| Indexes
|--------------------------------------------------------------------------
*/

investmentSchema.index({
  investor: 1,
  deal: 1
});

investmentSchema.index({
  createdAt: -1
});

export default mongoose.model(
  "Investment",
  investmentSchema
);