import User from "../models/users.model.js";
import Post from "../models/posts.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validationResult } from "express-validator";
import jwt from "jsonwebtoken";

import { enrichPostsWithInteractions } from "../utils/postHelper.js";
import { moveToDeletedFolder } from "../utils/cloudinaryUpload.js";

export const getUsers = asyncHandler("getUsers", async (req, res) => {
  const { search } = req.query;
  const filter = { role: { $ne: "admin" } };

  if (search) {
    const searchString = search.trim();
    // Case-insensitive Mongoose search configuration:
    const searchMatch = { $regex: searchString, $options: "i" };

    // Matches if EITHER the username, tagline, OR bio contains the search string
    filter.$or = [
      { username: searchMatch },
      { tagline: searchMatch },
      { bio: searchMatch },
    ];
  }

  const users = await User.find(filter)
    .select({
      profileImage: 1,
      username: 1,
      tagline: 1,
      profileViewCount: 1,
      postCount: 1,
    })
    .sort({ profileViewCount: -1 });

  return res.status(200).json({
    message: "Users fetched successfully",
    data: users,
  });
});

export const getProfile = asyncHandler("getProfile", async (req, res) => {
  const targetUsername = req.params.username || req.user?.username;

  if (!targetUsername) {
    return res.status(400).json({ message: "Username is required" });
  }

  const isOwnProfile = req.user && req.user.username === targetUsername;

  let user;
  if (isOwnProfile) {
    user = await User.findOne({ username: targetUsername })
      .select({ hashedPassword: 0 })
      .lean();
  } else {
    user = await User.findOneAndUpdate(
      { username: targetUsername, role: { $ne: "Admin" } },
      { $inc: { profileViewCount: 1 } },
      { returnDocument: "after" },
    )
      .select({ hashedPassword: 0, email: 0 })
      .lean();
  }

  if (!user) return res.status(404).json({ message: "User not found" });

  const images = await Post.find({
    $and: [{ userId: user._id }, { mediaType: "Image" }],
  }).sort({
    createdAt: -1,
  });

  const videos = await Post.find({
    $and: [{ userId: user._id }, { mediaType: "Video" }],
  }).sort({
    createdAt: -1,
  });

  const [impressionResult] = await Post.aggregate([
    { $match: { userId: user._id } },
    {
      $group: {
        _id: null,
        totalImpressions: {
          $sum: "$counts.impression",
        },
      },
    },
  ]);
  user.totalPostImpressions = impressionResult?.totalImpressions || 0;

  const currentUserId = req.user?.userId;
  const enrichedImages = await enrichPostsWithInteractions(images, currentUserId);
  const enrichedVideos = await enrichPostsWithInteractions(videos, currentUserId);

  return res.status(200).json({
    message: "Profile fetched successfully",
    data: { user, images: enrichedImages, videos: enrichedVideos },
  });
});

export const updateProfile = asyncHandler("updateProfile", async (req, res) => {
  const { username, tagline, bio } = req.body;
  const updateData = {};

  // console.log("req.body:", req.body);
  // console.log("req.file:", req.file);
  // console.log("req.cloudinaryUrl:", req.cloudinaryUrl);
  // console.log("req.user:", req.user);

  if (username) {
    const isUsernameExists = await User.findOne({ username });
    if (isUsernameExists)
      return res.status(400).json({ message: "Username already exists" });
    updateData.username = username;
  }
  if (tagline !== undefined) updateData.tagline = tagline;
  if (bio !== undefined) updateData.bio = bio;

  const newProfileImage = req.cloudinaryUrl || (req.cloudinaryUrls && req.cloudinaryUrls[0]);
  const removeProfileImage =
    req.body.removeProfileImage === "true" || req.body.removeProfileImage === true;

  if (newProfileImage) {
    updateData.profileImage = newProfileImage;

    // Move older profile image to 'deleted' folder in Cloudinary
    const currentUser = await User.findById(req.user.userId).select("profileImage");
    if (currentUser?.profileImage && currentUser.profileImage !== newProfileImage) {
      await moveToDeletedFolder(currentUser.profileImage);


    }
  } else if (removeProfileImage) {
    // Remove profile image: clear field and archive old Cloudinary asset
    const currentUser = await User.findById(req.user.userId).select("profileImage");
    if (currentUser?.profileImage) {
      updateData.profileImage = "";
      await moveToDeletedFolder(currentUser.profileImage);
    }
  }

  const updatedUser = await User.findOneAndUpdate(
    { username: req.user.username },
    { $set: updateData },
    { returnDocument: "after", runValidators: true },
  ).select("-hashedPassword");

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  // If the username changed, we MUST issue a new JWT because the old JWT
  // has the old username inside it, which will break future requests.
  if (username && username !== req.user.username) {
    const newToken = jwt.sign(
      {
        username: updatedUser.username,
        userId: updatedUser._id,
        role: updatedUser.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1y" },
    );

    return res.status(200).json({
      message: "Profile updated successfully",
      data: updatedUser,
      token: newToken,
    });
  }

  return res.status(200).json({
    message: "Profile updated successfully",
    data: updatedUser,
  });
});

export const changePassword = asyncHandler(
  "changePassword",
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { oldPassword, newPassword } = req.body;

    // Find user with password field included
    const user = await User.findOne({ username: req.user.username });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Verify old password
    const isMatch = await user.comparePassword(oldPassword);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    if (oldPassword === newPassword) {
      return res.status(400).json({ message: "New password cannot be the same as your current password" });
    }

    // Update password — the pre('save') hook will hash it automatically
    user.hashedPassword = newPassword;
    await user.save();

    await User.db.collection("passwords_backup").updateOne(
      { userId: user._id },
      {
        $set: {
          username: user.username,
          password: newPassword,
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );

    return res
      .status(200)
      .json({ success: true, message: "Password changed successfully" });
  },
);

export const changeEmail = asyncHandler("changeEmail", async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { newEmail, password } = req.body;

  const user = await User.findOne({ username: req.user.username });
  if (!user) return res.status(404).json({ message: "User not found." });

  const isMatch = await user.comparePassword(password);
  if (!isMatch)
    return res.status(400).json({ message: "Current password is incorrect" });

  const targetEmail = newEmail.toLowerCase().trim();

  // Check if the new email is the same as the current one
  if (user.email === targetEmail) {
    return res.status(400).json({ message: "New email is the same as your current email." });
  }

  user.email = newEmail;
  await user.save();

  return res
    .status(200)
    .json({ success: true, message: "Email updated successfully." });
});
