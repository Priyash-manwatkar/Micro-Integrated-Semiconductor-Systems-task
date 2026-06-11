const calculateRiskScore = (riskLevel) => {

  const scores = {
    Low: 30,
    Medium: 60,
    High: 90
  };

  return scores[riskLevel] || 0;
};

export default calculateRiskScore;