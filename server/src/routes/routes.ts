import type {Router} from "express"
import express from "express"
import { getPhotos } from "../controllers/galleryController.js"
import { registerUser, loginUser, logoutUser } from "../controllers/authController.js"
import { getCurrentUser } from "../controllers/meController.js"


export const galleryRouter:Router = express.Router()
export const authRouter:Router = express.Router()

galleryRouter.get('/', getPhotos)
authRouter.get('/me', getCurrentUser)
authRouter.post('/login', loginUser)
authRouter.post('/register', registerUser)
authRouter.get('/logout', logoutUser)
