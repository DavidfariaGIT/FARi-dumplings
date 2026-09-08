import type {Router} from "express"
import express from "express"
import { getPhotos } from "../controllers/galleryController"

export const galleryRouter:Router = express.Router()

galleryRouter.get('/photos', getPhotos)