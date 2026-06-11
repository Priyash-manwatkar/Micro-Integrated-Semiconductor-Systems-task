import mongoose from "mongoose";

const dealSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true
    },

    industry: {
      type: String,
      required: true,
      index: true
    },

    investmentRequired: {
      type: Number,
      required: true
    },

    expectedROI: {
      type: Number,
      required: true,
      index: true
    },

    riskLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
      index: true
    },

    status: {
      type: String,
      enum: ["Open", "Partially Filled", "Closed"],
      default: "Open"
    },

    description: {
      type: String,
      required: true
    },

    minInvestment: {
      type: Number,
      required: true
    },

    maxInvestment: {
      type: Number,
      required: true
    },

    targetAmount: {
      type: Number,
      required: true
    },

    currentRaisedAmount: {
      type: Number,
      default: 0
    },

    closingDate: {
      type: Date,
      required: true,
      index: true
    },

    tags: [
      {
        type: String,
        trim: true
      }
    ],

    riskScore: {
      type: Number,
      default: 0
    },

    popularity: {
      type: Number,
      default: 0
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    isDeleted: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);



dealSchema.index({
  industry: 1,
  riskLevel: 1
});

dealSchema.index({
  expectedROI: -1
});

dealSchema.index({
  status: 1
});



dealSchema.pre("save", function (next) {

  if (
    this.currentRaisedAmount >= this.targetAmount ||
    new Date() > this.closingDate
  ) {
    this.status = "Closed";
  }
  else if (this.currentRaisedAmount > 0) {
    this.status = "Partially Filled";
  }
  else {
    this.status = "Open";
  }

  next();
});

export default mongoose.model("Deal", dealSchema);