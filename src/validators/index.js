import { body } from 'express-validator';
import { AvailableUserRole} from '../constants/userRoles.js'

const userRegisterValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("email is required")
            .isEmail()
            .withMessage("email is not valid"),
        body("username")
             .trim()
             .notEmpty()
             .withMessage("username is required")
             .isLowercase()
             .withMessage("username must be in lowercase")
             .isLength({min: 3})
             .withMessage("username must be at least 3 characters long"),  
        body("password")
            .trim()
            .notEmpty()
            .withMessage("password is required"),
        body("fullName")
            .trim()
            .notEmpty()
            .withMessage("fullName is required")

    ]
}

const userLoginValidator = () => {
    return [
        body("email")
             .optional()
             .isEmail()
             .withMessage("email is not valid"),
        body("username")
             .optional()
             .isLowercase()
             .withMessage("username must be in lowercase"),
        body("password").trim().notEmpty().withMessage("password is required")
    ]
}
const userChangeCurrentPasswordValidator = () => {
    return [
        body("oldPassword").trim().notEmpty().withMessage("old password is required"),
        body("newPassword").trim().notEmpty().withMessage("new password is required")
    ]
}

const userForgotPasswordValidator = () => { 
    return [
        body("email")
        .notEmpty()
        .withMessage("email is required")
        .isEmail()
        .withMessage("email is not valid")
    ]
}

const userResetPasswordValidator = () => {
    return [
        body("newPassword")
        .trim()
        .notEmpty()
        .withMessage("new password is required")
    ]
}

const createProjectValidator = () => {
    return [
        body("name")
        .notEmpty()
        .withMessage("project name is required"),
    body("description")
        .optional()
    ]
}

const addMembertoProjectValidator = () => {
    return [
        body("email")
        .trim()
        .notEmpty()
        .withMessage("email is required")
        .isEmail()
        .withMessage("email is not valid"),
        body("role")
        .notEmpty()
        .withMessage("role is required")
        .isIn(AvailableUserRole)
        .withMessage("role is invalid")
    ]
}

export {
    userRegisterValidator,
    userLoginValidator,
    userChangeCurrentPasswordValidator,
    userForgotPasswordValidator,
    userResetPasswordValidator,
    createProjectValidator,
    addMembertoProjectValidator

}