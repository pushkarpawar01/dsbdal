import User from "./models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const OAuth = async (req, res) => {
    const token = req.body;
    try {
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID
        });
        const payload = ticket.getPayload();;
        const email = payload.email;
        const name = payload.name;
        const googleId = payload.sub;

        let user = await User.find({email});
        if(!user) {
            user = new User({
                email,
                name,
                username: googleId,
                role: "Donar"
            })
        }
        await user.save();
        const jwtToken = jwt.sign({email: user.email, name:user.name, role: user.role}, process.env.JWT_SECRET, {expiresIn: "1h"});
        res.status(200).json({token: jwtToken, role: user.role, message: "login successfull.."});

    }catch (error) {
        console.error("error:", error);
        res.status(500).json({message: "error with google login.."})
    }
}

const login = aysnc (req, res) => {
    const {email, password} = req.body;
    if(!email || !password) {
        return res.status(403).json({messsage: "invalid credentials.."});
    }
    const user = await User.find({email});
    if(!user) {
        return res.status(400).json({messsage: "user not found.."});
    }
    if(user.role === "NGO" && !user.isapproved) {
        return res.status(400).json({message: "NGO is awaitng approval.."});
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.status(403).json({messsage: "invalid credentials.."});
    }
    const token = await jwt.sign({email: user.email, role: user.role}, process.env.JWT_SECRET, {expiresIn: "1h"});
    res.status(200).json({token, role: user.role, message: "login successfull.."});
}