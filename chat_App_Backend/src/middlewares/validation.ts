import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";
import { errorResponse } from "../utils/apiResponse";

// Validation middleware
export const validateRequest = (req: Request, res: Response, next: NextFunction): any => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errorResponse("Validation failed", errors.array()));
  }
  next();
};

// Registration validation rules
export const registerValidation = [
  body("username")
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage("Username can only contain letters, numbers, and underscores"),
  
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail(),
  
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-zA-Z\d@$!%*?&]/)
    .withMessage("Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"),
  
  body("phoneNo")
    .optional()
    .isMobilePhone("any")
    .withMessage("Please provide a valid phone number"),
  
  body("bio")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage("Bio must not exceed 200 characters"),
];

// Login validation rules
export const loginValidation = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail(),
  
  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];

// Message validation rules
export const messageValidation = [
  body("receiverId")
    .notEmpty()
    .withMessage("Receiver ID is required")
    .isString()
    .withMessage("Receiver ID must be a string"),
  
  body("content")
    .trim()
    .notEmpty()
    .withMessage("Message content cannot be empty")
    .isLength({ max: 5000 })
    .withMessage("Message is too long (max 5000 characters)"),
];
