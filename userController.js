import multer from "multer";
import User from "./models/user.js";
import path from "path";
import bcrypt from "bcrypt";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },
    filename: (req, file, cb) => {
        cb(null, Date.now(), path.extname(file.originalname));
    }
});

const uploads = multer({ storage: storage });

const validateNGOEmail = async (req, res) => {
    const { email } = req.body;
    try {
        const NGOEmail = await User.findOne({ email });
        if (NGOEmail) {
            return res.json({ exists: true, message: "NGO email exists." })
        }
        else {
            return res.json({ exists: false, message: "NGO email does not exists." })
        }
    }
    catch (error) {
        console.error("error:", error);
        res.status(400).json({ message: "error in email." })
    }
}

const signup = async (req, res) => {
    try {
        const { name, email, username, role, address, darpanId, password, ngo_email } = req.body;

        if (darpanId) {
            darpanId = darpanId.trim();
        }
        if (role === "NGO" && (!darpanId || !darpanRegex.test(darpanId))) {
            return res.status(400).json({ message: "invalid or missing darpan id." })
        }
        if (!name || !email || !username || !password || !role || !address) {
            return res.status(400).json({ message: "all fields are required." })
        }
        if (role === "Donar" || role === "NGO" && !address) {
            res.status(400).json({ message: "address is required." })
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            res.status(400).json({ message: "user already exists." })
        }
        const hashedpasssowrd = await bcrypt.hash(password, 10);
        const user = new User({
            name,
            email,
            username,
            role,
            passsword: hashedpassword,
            address,
            ngo_email,
            image_url: imageurl,
            isApproved: role === "NGO" || role === "Volunteer" ? true : false
        })

        await user.save();
        return res.status(200).json({ message: "sign up successful.." })
    }
    catch (error) {
        console.error("error:", error);
        return res.status(500).json({message: "internal server error.."});
    }
}