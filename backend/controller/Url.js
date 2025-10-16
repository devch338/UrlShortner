

const Url = require('../models/url');
const dotenv=require("dotenv")
dotenv.config();

exports.urlShortner=async(req,res)=>{
    try {

   const { originalUrl } = req.body; 
if (!originalUrl) return res.status(400).json({ message: 'URL is required' });

const { nanoid } = await import('nanoid');
const shortCode = nanoid(6);
const newUrl = await Url.create({ originalUrl, shortCode });


res.json({ shortUrl: `${process.env.BASE_URL}/api/r/${shortCode}` });
} catch (error) {
res.status(500).json({ error: 'Server Error' });
}
}

exports.getCode=async(req,res)=>{
    try {
      const url = await Url.findOne({ shortCode: req.params.code });
       if (!url) return res.status(404).json({ message: 'URL not found or expired' });


       res.redirect(url.originalUrl);
} catch (error) {
res.status(500).json({ error: 'Server Error' });
}
}