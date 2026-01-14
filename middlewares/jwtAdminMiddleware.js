const jwt = require("jsonwebtoken");

const jwtAdminMiddleware = (req, res, next) => {
  // token is passed from client to server via authorization key in request headers

  // Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6Im5ic2FyYXRobGFsQGdtYWlsLmNvbSIsIn

  // we user bearer token here, so we need to remove the bearer keyword and sepreate token from it
  // since it is a string, we converted it into an array using split method
  // and we will get the token from 1st index
  let token = req.headers.authorization.split(" ")[1];

  try {
    if (token) {
      let decodedData = jwt.verify(token, process.env.jwtSecretKey);

      if (decodedData) {
        // next and update the req

        if (decodedData.userType == "admin") {
          req.user = decodedData.email;
          next();
        } else {
          res
            .status(403)
            .json({ message: "This operation can only be done by admin" });
        }
      } else {
        res.status(401).json({ message: "Invalid Token, please login" });
      }
    } else {
      res.status(401).json({ message: "Token Is Required, please login" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message:
        "Something went wrong while validating token,please try login again",
    });
  }
};

module.exports = jwtAdminMiddleware;
