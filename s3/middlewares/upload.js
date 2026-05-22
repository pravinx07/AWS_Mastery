import multer from "multer";

const storage = multer.memoryStorage();


export const upload = multer({
    storage,

    limits: {
        fileSize: 5 * 1024 * 1024 , // 5MB
    },
    fileFilter: (req,file,cb) => {
        const allowedMimeTypes = [
            "image/png",
            "image/jpeg",
            "image/jpg",
            "image/webp",
        ]

        if(allowedMimeTypes.includes(file.mimetype)){
            cb(null, true)
        }else{
            cb(new Error("Invalid file type"))
        }
    }
})