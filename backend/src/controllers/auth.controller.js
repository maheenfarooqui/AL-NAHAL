import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import bcrypt from "bcrypt"

dotenv.config();

// Vercel sets VERCEL=1 at runtime, so live always counts as production.
const isProduction = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

// Frontend and backend are on different Vercel domains, so in production the
// cookie must be SameSite=None + Secure to be sent cross-site.
// clearCookie must use the SAME options, otherwise the browser keeps the cookie.
const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

const FRONTEND_URL = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, "");

function setTokenCookie(res, token) {
  res.cookie("token", token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOKEN_EXPIRY = "7d";
// Case-insensitive match so older accounts saved with capital letters still work.
const CASE_INSENSITIVE = { locale: "en", strength: 2 };

// Only accept plain strings from the request body. Objects like {"$ne": null}
// would otherwise be treated as MongoDB operators (NoSQL injection).
const asString = (value) => (typeof value === "string" ? value.trim() : "");

function signToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWTSECRECT_KEY,
    { expiresIn: TOKEN_EXPIRY },
  );
}

async function registerUser(req, res) {
  try {
    // Never take `role` from the request: everyone who signs up is a normal user.
    // Admins are set directly in the database.
    const username = asString(req.body.username);
    const email = asString(req.body.email).toLowerCase();
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (username.length < 3 || username.length > 30) {
      return res.status(400).json({
        message: "Name must be between 3 and 30 characters.",
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email." });
    }

    if (password.length < 6 || password.length > 72) {
      return res.status(400).json({
        message: "Password must be between 6 and 72 characters.",
      });
    }

    const userAlreadyExists = await userModel
      .findOne({ $or: [{ username }, { email }] })
      .collation(CASE_INSENSITIVE);

    if (userAlreadyExists) {
      return res.status(409).json({
        message: "User Already Exists",
      });
    }

    const hash = await bcrypt.hash(password, 12);

    const user = await userModel.create({
      username,
      email,
      password: hash,
      role: "user",
    });

    setTokenCookie(res, signToken(user));
    // Do not send the password hash back; the token is already in an httpOnly cookie.
    const { password: _password, ...safeUser } = user.toObject();
    res.status(201).json({ message: "User created sucessfully", user: safeUser });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

async function loginUser(req, res) {
  // Same message for "no user" and "wrong password" so attackers
  // cannot find out which emails are registered.
  const invalid = () =>
    res.status(401).json({ message: "Invalid email or password" });

  try {
    const email = asString(req.body.email).toLowerCase();
    const username = asString(req.body.username);
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if ((!email && !username) || !password) {
      return invalid();
    }

    const user = await userModel
      .findOne(email ? { email } : { username })
      .collation(CASE_INSENSITIVE);

    // Google-only accounts have no password.
    if (!user || !user.password) {
      return invalid();
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return invalid();
    }

    setTokenCookie(res, signToken(user));
    res.status(201).json({ message: "User logIn sucessfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

async function logoutUser(req,res){
 try {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}


async function currentUser(req, res) {
  try {
    // Authentication middleware must set req.user
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please log in.",
      });
    }

    const user = await userModel
      .findById(userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Current user fetched successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}



async function googleAuthCallback(req, res) {
  try {
    const user = req.user;

    if (!user) {
      return res.redirect(`${FRONTEND_URL}/auth`);
    }

    setTokenCookie(res, signToken(user));

    return res.redirect(`${FRONTEND_URL}/`);
  } catch (error) {
    console.log("Google Auth Error:", error);

    return res.redirect(`${FRONTEND_URL}/auth`);
  }
}



// Like currentUser, but for guests too: always 200, with user = null when
// nobody is logged in. Lets the site check login on every page without the
// browser logging a 401 error each time a guest visits.
async function sessionUser(req, res) {
  try {
    const userId = req.user?.id;
    const user = userId
      ? await userModel.findById(userId).select("-password")
      : null;

    return res.status(200).json({
      success: true,
      user: user || null,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

export { registerUser, loginUser ,logoutUser,currentUser ,sessionUser,googleAuthCallback};
