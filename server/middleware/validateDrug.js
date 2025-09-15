// server/middleware/validateDrug.js

module.exports = function (req, res, next) {
  const { name, dosage, card, pack, perDay } = req.body;

  // a. Name phải dài hơn 5 ký tự
  if (!name || name.length <= 5) {
    return res.status(400).json({ message: "Name must be longer than 5 characters" });
  }

  // b. Dosage phải theo format: XX-morning,XX-afternoon,XX-night
  const dosageRegex = /^\d{1,2}-morning,\d{1,2}-afternoon,\d{1,2}-night$/;
  if (!dosageRegex.test(dosage)) {
    return res.status(400).json({
      message: "Dosage must follow format: XX-morning,XX-afternoon,XX-night"
    });
  }

  // c. Card phải > 1000
  if (!card || card <= 1000) {
    return res.status(400).json({ message: "Card must be more than 1000" });
  }

  // d. Pack phải > 0
  if (!pack || pack <= 0) {
    return res.status(400).json({ message: "Pack must be more than 0" });
  }

  // e. PerDay phải > 0 và < 90
  if (!perDay || perDay <= 0 || perDay >= 90) {
    return res.status(400).json({ message: "PerDay must be between 1 and 89" });
  }

  // Nếu tất cả đều hợp lệ thì cho đi tiếp
  next();
};
