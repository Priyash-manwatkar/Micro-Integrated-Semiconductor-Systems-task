import mongoose from "mongoose";

import Deal from "../models/Deal.js";
import Investments from "../models/Investments.js";
import Intrest from "../models/Intrest.js";



export const expressInterest = async (
  req,
  res
) => {
  try {

    const { dealId, amount } = req.body;

    const deal =
      await Deal.findById(dealId);

    if (!deal || deal.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Deal not found"
      });
    }

    const interest =
      await Interest.create({
        investor: req.user.id,
        deal: dealId,
        amount
      });

    deal.popularity += 1;

    await deal.save();

    res.status(201).json({
      success: true,
      interest
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



export const investInDeal = async (
  req,
  res
) => {

  const session =
    await mongoose.startSession();

  session.startTransaction();

  try {

    const { dealId, amount } = req.body;

    const deal =
      await Deal.findById(dealId)
      .session(session);

    if (!deal || deal.isDeleted) {

      await session.abortTransaction();

      return res.status(404).json({
        success: false,
        message: "Deal not found"
      });
    }

    if (deal.status === "Closed") {

      await session.abortTransaction();

      return res.status(400).json({
        success: false,
        message: "Deal closed"
      });
    }

   

    if (amount < deal.minInvestment) {

      await session.abortTransaction();

      return res.status(400).json({
        success: false,
        message:
          "Below minimum investment"
      });
    }

    if (amount > deal.maxInvestment) {

      await session.abortTransaction();

      return res.status(400).json({
        success: false,
        message:
          "Above maximum investment"
      });
    }

   

    const remainingAmount =
      deal.targetAmount -
      deal.currentRaisedAmount;

    if (amount > remainingAmount) {

      await session.abortTransaction();

      return res.status(400).json({
        success: false,
        message:
          "Investment exceeds target amount"
      });
    }

  

    deal.currentRaisedAmount += amount;

    await deal.save({ session });

   

    const investment =
      await Investment.create(
        [
          {
            investor: req.user.id,
            deal: dealId,
            amount,
            roiAtInvestment:
              deal.expectedROI
          }
        ],
        { session }
      );

    await session.commitTransaction();

    session.endSession();

    res.status(201).json({
      success: true,
      investment: investment[0]
    });

  } catch (error) {

    await session.abortTransaction();

    session.endSession();

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};