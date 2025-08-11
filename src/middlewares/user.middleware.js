import { checkSchema, validationResult } from "express-validator";

const createUserReqSchema = checkSchema({
  name: {
    notEmpty: {
      errorMessage: "Name is required"
    },
    isString: {
      errorMessage: "Name must be a string"
    },
    trim: true
  },
  email: {
    notEmpty: {
      errorMessage: "Email is required"
    },
    isEmail: {
      errorMessage: "Invalid email format"
    },
    normalizeEmail: true
  },
  phone: {
    notEmpty: {
      errorMessage: "Phone number is required"
    },
    isMobilePhone: {
      errorMessage: "Invalid phone number"
    }
  }
});

function validateCreateUserReq(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

export { createUserReqSchema, validateCreateUserReq };
