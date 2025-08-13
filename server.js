const express = require("express");
const admin = require("firebase-admin");
const bodyParser = require("body-parser");
const cors = require("cors");
require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// ✅ Load Firebase Admin SDK credentials (Download from Firebase Console)
//const serviceAccount = JSON.parse(process.env.FIREBASE_KEY_JSON);
//const serviceAccount = require("./serviceAccountKey.json");

const serviceAccount = {
  type: process.env.FIREBASE_TYPE,
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
  // Add other fields from your JSON as needed
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

/**
 * API to send push notification
 * Params:
 *  - token (required) → Target device's FCM token
 *  - title (optional) → Notification title
 *  - body (optional)  → Notification body
 *  - path (optional)  → Click action URL
 */
app.post("/send-notification", async (req, res) => {
  const { token, title, body, path } = req.body;

  if (!token) {
    return res.status(400).json({ success: false, error: "FCM token is required" });
  }

  const message = {
    notification: {
      title: title || "Default Title",
      body: body || "Default Body",
    },
    data: {
      click_action: path || "https://sync.drmorepen.com/lms/layout.html"
    },
    token: token,
  };

  try {
    const response = await admin.messaging().send(message);
    console.log("✅ Notification sent:", response);
    res.json({ success: true, messageId: response });
  } catch (err) {
    console.error("❌ Error sending notification:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

