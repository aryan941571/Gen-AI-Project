const express = require("express")
const authController = require("../controller/auth.controller")
const authRouter = express.Router()
const authMiddleware = require("../middleware/auth.middleware")


/**
 * @routes POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register" , authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description login user with email or password
 * @access Public
 */
authRouter.post("/login" , authController.loginUserController)
/**
 * @route GET /api/auth/logout
 * @description clear token from user  cookie and add the token inblacklist
 * @access Public
 */

authRouter.get("/logout" , authController.logoutUserController)

/**
 * @routes GET/api/auth/get-me
 * @description Get the current logged in user details
 * @access Private
 */

authRouter.get("/get-me",authMiddleware.authUser, authController.getMeControler)



module.exports = authRouter