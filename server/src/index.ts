import express from 'express'
import type { Express } from 'express'

const PORT = 8000
export const app:Express = express() 

app.listen(PORT, ():void => {
    console.log(`listening on port: ${PORT}`)
})