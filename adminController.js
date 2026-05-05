import User from "./models/user.js";

const getApprovedngos = async (req, res) => {
    try {
        const approvedNGPO = await User.find({ role: "NGO", isApproved: true });
        res.status(200).json(approvedNGPO);
    }
    catch (error) {
        res.status(400).json({ message: "server error.." });
    }
}

const approveNGO = async (req, res) => {
    try {
        const ngo = await User.findById(req.params.id);
        if (!ngo) {
            return res.status(400).json({ message: "no ngos found.." });
        }
        ngo.isApproved = true;
        await User.save();
        res.status(200).json({ message: "NGO approved.." })
    }
    catch (error) {
        return res.status(500).json({ message: "server error.." })
    }
};

export default { getApprovedngos, approveNGO };