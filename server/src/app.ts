import type { Express, Request, Response } from "express"
import cors from 'cors'

import {app} from "./index"
import { galleryRouter } from "./routes/routes"

app.use(cors())

app.use('/gallery', galleryRouter)

app.get("/", (req:Request, res:Response<{message:string}>):void => {
    res.json({message: "home route is working great"})
}) 