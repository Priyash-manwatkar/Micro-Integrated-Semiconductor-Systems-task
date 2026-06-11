import Deal from "../models/Deal.js";
import calculateRiskScore from "../utils/calculateRiskScore.js";



export const createDeal = async (req, res) => {
  try {
    const data = req.body;

    const deal = await Deal.create({
      ...data,
      riskScore: calculateRiskScore(data.riskLevel),
      createdBy: req.user.id
    });

    res.status(201).json({
      success: true,
      deal
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get All Deals
|--------------------------------------------------------------------------
*/

export const getDeals = async (req, res) => {
  try {

    const {
      industry,
      riskLevel,
      minROI,
      page = 1,
      limit = 10
    } = req.query;

    const filter = {
      isDeleted: false
    };

    if (industry) {
      filter.industry = industry;
    }

    if (riskLevel) {
      filter.riskLevel = riskLevel;
    }

    if (minROI) {
      filter.expectedROI = {
        $gte: Number(minROI)
      };
    }

    const deals = await Deal.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Deal.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      deals
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get Single Deal
|--------------------------------------------------------------------------
*/

export const getDealById = async (req, res) => {
  try {

    const deal = await Deal.findById(
      req.params.id
    );

    if (!deal || deal.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Deal not found"
      });
    }

    res.status(200).json({
      success: true,
      deal
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
|--------------------------------------------------------------------------
| Update Deal
|--------------------------------------------------------------------------
*/

export const updateDeal = async (req, res) => {
  try {

    const deal = await Deal.findById(
      req.params.id
    );

    if (!deal || deal.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Deal not found"
      });
    }

    Object.assign(deal, req.body);

    if (req.body.riskLevel) {
      deal.riskScore =
        calculateRiskScore(
          req.body.riskLevel
        );
    }

    await deal.save();

    res.status(200).json({
      success: true,
      deal
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
|--------------------------------------------------------------------------
| Soft Delete Deal
|--------------------------------------------------------------------------
*/

export const deleteDeal = async (
  req,
  res
) => {
  try {

    const deal = await Deal.findById(
      req.params.id
    );

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: "Deal not found"
      });
    }

    deal.isDeleted = true;

    await deal.save();

    res.status(200).json({
      success: true,
      message: "Deal deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};