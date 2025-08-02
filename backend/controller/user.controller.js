export const getCurrentUser = async (req, res) => {
  try {
    res.status(200).json({
      message: "Current user fetched successfully",
      user: req.user, // This was attached in isAuth
    });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error });
  }
};