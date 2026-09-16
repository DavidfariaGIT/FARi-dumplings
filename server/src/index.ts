import express from 'express'
import type { Express } from 'express'
import { galleryRouter, authRouter } from "./routes/routes"
import cors from 'cors'

const app:Express = express() 
const PORT = 8000

app.use(cors())

app.use(express.json())

app.use("/gallery", galleryRouter)
app.use("/api/auth", authRouter)


app.listen(PORT, () => {
  console.log(`listening on port: ${PORT}`)
})