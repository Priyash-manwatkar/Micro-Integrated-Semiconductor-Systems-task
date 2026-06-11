import Intrest from "../models/Intrest.js";
import Investments from "../models/Investments.js";

export const getOverview = async (
  req,
  res
) => {
  try {

   

    const interestedInvestors =
      await Interest.distinct(
        "investor"
      );

   

    const actualInvestors =
      await Investment.distinct(
        "investor"
      );

   

    const totalRaised =
      await Investment.aggregate([
        {
          $group: {
            _id: null,
            total: {
              $sum: "$amount"
            }
          }
        }
      ]);

    const raisedAmount =
      totalRaised[0]?.total || 0;

   

    const conversionRate =
      interestedInvestors.length === 0
        ? 0
        : (
            (actualInvestors.length /
              interestedInvestors.length) *
            100
          ).toFixed(2);

    res.status(200).json({
      success: true,

      totalInterested:
        interestedInvestors.length,

      totalInvestors:
        actualInvestors.length,

      totalRaised: raisedAmount,

      conversionRate:
        `${conversionRate}%`
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};
export const getInvestmentTrends =
  async (req, res) => {

    try {

      const trends =
        await Investment.aggregate([
          {
            $group: {
              _id: {
                year: {
                  $year:
                    "$createdAt"
                },
                month: {
                  $month:
                    "$createdAt"
                }
              },

              totalInvestment: {
                $sum: "$amount"
              },

              totalTransactions: {
                $sum: 1
              }
            }
          },

          {
            $sort: {
              "_id.year": 1,
              "_id.month": 1
            }
          }
        ]);

      res.status(200).json({
        success: true,
        trends
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message
      });

    }
  };