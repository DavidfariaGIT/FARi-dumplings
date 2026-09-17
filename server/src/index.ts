import express from 'express'
import type { Express } from 'express'
import { galleryRouter, authRouter } from "./routes/routes"
import cors from 'cors'
import session from 'express-session'
import 'dotenv/config'

const app:Express = express() 
const PORT = 8000
const secret = process.env.SECERT_KEY 


if (!secret) {
  throw new Error('SECERT_KEY is missing from the environment')
}

app.use(cors({
   origin: "http://localhost:5173",
   credentials: true,
}))
app.use(session({
  secret: secret,
  resave: false, 
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,
    sameSite: 'lax'
  }
}))
app.use(express.json())

app.use("/gallery", galleryRouter)
app.use('/apli/auth/me', authRouter)
app.use("/api/auth", authRouter)


app.listen(PORT, () => {
  console.log(`listening on port: ${PORT}`)
})