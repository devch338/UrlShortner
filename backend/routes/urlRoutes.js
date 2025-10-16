const express = require("express")
const router = express.Router()


const {urlShortner,getCode}=require("../controller/Url")

router.post("/short",urlShortner);
router.get("/r/:code",getCode);

module.exports=router;