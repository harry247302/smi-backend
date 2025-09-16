const express = require('express');
const { default: mongoose } = require('mongoose');
const blogs_router = require('./route/blogRoute');
const blogSeoRouter = require('./route/SeoManagerRoutes');
const SeoRouter = require('./route/SeoManagerRoutes');
const bodyParser = require('body-parser');
const { google } = require('googleapis');
const app = express();
const cors = require('cors');   // ✅ Import cors
const enquiryRouter = require('./route/enquiry');
const admin_router = require('./route/auth');
const cookieParser  =  require("cookie-parser");
app.use(cookieParser());
app.use(express.json());

const oAuth2Client = new google.auth.OAuth2(
  "89016747254-q1gbme7o595h317ggfsn67e8e5el7r14.apps.googleusercontent.com",
  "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",
  "http://localhost:5173/oauth2callback"
);

oAuth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });



app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "https://login.smilessence.co.in",
      "https://web.smilessence.co.in"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "blog_content-type"],
    credentials: true, // 🔥 must be true when using cookies
  })
);



app.get("/", (req, res) => {
  try {
    res.send("Hello! Your Express server is running 🚀");
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong!");
  }
});

app.use(bodyParser.json())

const databaseConnection = async ()=>{
  try {
    const connect = mongoose.connect('mongodb+srv://shadabshaikhtech_db_user:smilessence@cluster0.bzgksif.mongodb.net/')
    if(connect){
      console.log("Server connect to database!")
    } 
  } catch (error) {
    console.log(error)
  }
}

databaseConnection()

app.get("/",(req,res)=>{
  res.send("dactor saheb.....!")
})

app.use("/blogs", blogs_router);
app.use("/SeoRouter",SeoRouter)
app.use("/enquiry",enquiryRouter)
app.use("/admin",admin_router)
const PORT = 8003;
app.listen(PORT, () => {
  console.log(`✅ Server is running at ${PORT}`);
});
