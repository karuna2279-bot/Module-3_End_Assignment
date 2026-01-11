const Case = require("../models/Case");

exports.createCase = async (req, res) => {
  const crmCase = new Case(req.body);
  await crmCase.save();
  res.json(crmCase);
};

exports.updateCase = async (req, res) => {
  const updated = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};
