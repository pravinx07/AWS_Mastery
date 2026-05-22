import express from "express"
import {upload} from "../middlewares/upload.js"
import {s3} from "../config/s3.js"


import { PutObjectCommand } from "@aws-sdk/client-s3"

const router = express.Router();

router.post("/upload",upload.single("image"),
async(req,res) => {
    try {
        if(!req.file){
            return res.status(400).json({
                message:"No file uploaded"
            })
        }

        const file = req.file;

        const filekey = `profile-image/${Date.now()}-${file.originalname}`;

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: filekey,
            Body: file.buffer,
            ContentType: file.mimetype
        })

        await s3.send(command)
        const imageUrl =
        `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${filekey}`;

      res.status(200).json({
        success: true,
        imageUrl,
      });

    } catch (error) {
         console.error(error);

      res.status(500).json({
        message: "Upload failed",
      });
        
    }
})


export default router;