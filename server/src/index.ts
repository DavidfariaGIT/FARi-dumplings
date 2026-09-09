import express from 'express'
import type { Express } from 'express'
import { galleryRouter } from "./routes/routes"
import cors from 'cors'

const app:Express = express() 
const PORT = 8000

app.use(cors())

app.use(express.json())

app.use("/gallery", galleryRouter)

app.get("/", (req, res) => {
    res.json({message: 'get received'})
})


app.listen(PORT, () => {
  console.log(`listening on port: ${PORT}`)
})