import type { Request, Response } from "express";
import { getDBConnection } from "../db/db.js";

export const getPhotos = async (
    req:Request<{}, unknown, {}, {}>,
    res:Response<any>
):Promise<void> => {
  try {
    
    const db = await getDBConnection()

    const gallery = await db.all('SELECT * FROM gallery')
   

    res.json({gallery})
  } catch(error) {
    if (error instanceof Error) {
        console.error('error fetching all gallery', error.message) 
    }
  }
}