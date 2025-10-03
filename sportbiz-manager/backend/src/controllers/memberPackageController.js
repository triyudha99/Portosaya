const MemberPackage = require('../models/MemberPackage');

exports.createMemberPackage = async (req, res) => {
  try {
    const { name, price, duration } = req.body;
    const createdBy = req.user.id;
    const pkg = await MemberPackage.create({ name, price, duration, createdBy });
    res.status(201).json(pkg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMemberPackages = async (req, res) => {
  try {
    const pkgs = await MemberPackage.find();
    res.json(pkgs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
