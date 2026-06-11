import mongoose from "mongoose";

const interestSchema = new mongoose.Schema(
  {
    investor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    deal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Deal",
      required: true
    },

    amount: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

interestSchema.index({
  investor: 1,
  deal: 1
});

export default mongoose.model(
  "Interest",
  interestSchema
);