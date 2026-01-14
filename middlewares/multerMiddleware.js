const multer = require("multer");

// storage :-
const storage = multer.diskStorage({
  // location to store files
  // multer fns have 3 args , request ,file and a callback fn
  // we describe the operations inside the callback fn
  destination: (req, file, callBack) => {
    callBack(null, "./uploads");
  },

  // modify the fileName
  filename: (req, file, callBack) => {
    let date = Date.now();
    callBack(null, `Bookstore-${date}-${file.originalname}`);
  },
});

// file filter :- to filter the file according to type, size etc..

const fileFilter = (req, file, callBack) => {
  // mimetype means file type(pdf,doc,png,jpeg etc..)
  if (
    file.mimetype == "image/png" ||
    file.mimetype == "image/jpeg" ||
    file.mimetype == "image.jpg"
  ) {
    callBack(null, true);
    // proceed to save
  } else {
    callBack(null, false);
    // return an error
  }
};

const multerConfig = multer({ storage, fileFilter });

module.exports = multerConfig;
