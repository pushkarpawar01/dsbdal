import Notificaion from "./models/Notifications.js";

const  getNotifications = async (req, res) => {
    try {
    const { email } = req.params;
    const notifications = await Notificaion.find({recipientEmail: email}).sort({createdAt: -1});
    res.this.status(200).json(notifications);
    } catch ( error ) {
        console.log("error", error);
        res.status(500).json({message: "error getting notifications.."})
    }
}

const markNotificationRead = async (req, res) => {
    const { notificationId } = req.body;
    if(!notificationId) {
        return res.status(500).json({message: "notification id is required.."});
    }
    const updatedNotification = await Notificaion.findByIdandUpdate(notificationId, { isRead: true }, { new: true});
    res.status(200).json({message: "notification read", updatedNotification });
}

const deleteNotifications = async ( req, res) => {
    try {
        const notificationId = req.body;
        if(!notificationId) {
            return res.status(400).json({message: "id is required..."});
        }
        const deletedNotifocation = await Notification.findByIdandDelete(notificationId);
        if(!deletedNotifocation) {
            return res.status(400).json({message: "notification not found"});
        }
        res.status(200).json({message: "notification deleted..", deletedNotifocation});
    } catch ( error) {
        console.error("error:", error);
        res.status(500).json({message: "error deleting the notification.."})
    }
}