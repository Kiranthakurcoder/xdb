// const multer = require("multer")
// const path = require("path")
// const crypto = require("crypto")



// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//       cb(null, './public')
//     },
//     filename: function (req, file, cb) {
//      crypto.randomBytes(12,(err,bytes)=>{
//        const fn = bytes.toString("hex") + path.extname(file.originalname)
//        cb(null, fn)
//      })
//     }
//   })
  
//   const upload = multer({ storage: storage })

//   module.exports = upload;

//   const multer = require("multer");
// const path = require("path");
// const crypto = require("crypto");

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, './public');
//   },
//   filename: function (req, file, cb) {
//     crypto.randomBytes(12, (err, bytes) => {
//       const fn = bytes.toString("hex") + path.extname(file.originalname);
//       cb(null, fn); 
//     });
//   }
// });

// const upload = multer({ storage: storage });

// module.exports = upload;



// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//       cb(null, "./public")
      
      
//     },
//     filename: function (req, file, cb) {
//        crypto.randomBytes(10,(err,bytes)=>{
//         const fn = bytes.toString("hex") + path.extname(file.originalname)
  
        
      
//         cb(null,fn)
      
//       } )
      
//     }
//   })
  
//   const upload = multer({ storage: storage });

// module.exports = upload;




// vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv

// const multer = require("multer");
// const path = require("path");
// const crypto = require("crypto");

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, './public/uploads');  // ✅ uploads folder ke andar save hoga
//   },  
//   filename: function (req, file, cb) {
//     crypto.randomBytes(12, (err, bytes) => {
//       if (err) return cb(err);
//       const fn = bytes.toString("hex") + path.extname(file.originalname);
//       cb(null, fn);
//     });  
//   }  
// });  

// const upload = multer({ storage: storage });

// module.exports = upload;



// import multer from "multer";
// import { CloudinaryStorage } from "multer-storage-cloudinary";
// import cloudinary from "./cloudinary.js" // 👈 ye wahi file hai jisme tu cloud_name etc. likha tha

// const storage = new CloudinaryStorage({
//   cloudinary,
//   params: {
//     folder: "profile_pics", // 👈 images Cloudinary ke is folder me jayengi
//     allowed_formats: ["jpg", "png", "jpeg"],
//   },
// });

// const upload = multer({ storage });

// export default upload;


// const multer = require("multer");
// const { CloudinaryStorage } = require("multer-storage-cloudinary");
// const cloudinary = require("./cloudinary");

// const storage = new CloudinaryStorage({
//   cloudinary,
//   params: {
//     folder: "profile_pics",
//     allowed_formats: ["jpg", "png", "jpeg"],
//   },
// });

// const upload = multer({ storage });

// module.exports = upload;





// const multer = require("multer");
// const { CloudinaryStorage } = require("multer-storage-cloudinary");
// const cloudinary = require("./cloudinary");

// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: {
//     folder: "sonix-app",           // Cloudinary pe folder name
//     allowed_formats: ["jpg", "jpeg", "png", "webp"],
//     transformation: [{ width: 800, height: 800, crop: "limit" }],
//   },
// });

// const upload = multer({ storage: storage });

// module.exports = upload;


const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary");

// Cloudinary storage config
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "sonix-app",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 800, height: 800, crop: "limit" }],
  },
});

// File filter - sirf image files allow karo
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Sirf image files allowed hain (jpg, jpeg, png, webp)"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
});

module.exports = upload;