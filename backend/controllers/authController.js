const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, role, phone, village, gender, age,
            specialization, experience, qualification, consultationFee, languages } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const user = await User.create({
      name, email, password, role, phone, village, gender, age,
      specialization, experience, qualification, consultationFee, languages,
      isApproved: role === 'doctor' ? false : true
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
      token: generateToken(user._id, user.role)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid email or password' });

    if (user.isBlocked)
      return res.status(403).json({ message: 'Your account has been blocked. Contact admin.' });

    if (user.role === 'doctor' && !user.isApproved)
      return res.status(403).json({ message: 'Your doctor account is pending admin approval.' });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      village: user.village,
      avatar: user.avatar,
      specialization: user.specialization,
      isApproved: user.isApproved,
      token: generateToken(user._id, user.role)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/auth/me
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @PUT /api/auth/profile
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const fields = ['name','phone','village','gender','age','avatar',
                    'specialization','experience','qualification','consultationFee','languages','isAvailable'];
    fields.forEach(f => { if (req.body[f] !== undefined) user[f] = req.body[f]; });
    if (req.body.password) user.password = req.body.password;
    const updated = await user.save();
    res.json({ ...updated._doc, password: undefined, token: generateToken(updated._id, updated.role) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { register, login, getMe, updateProfile };