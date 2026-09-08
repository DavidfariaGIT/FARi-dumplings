import type { Request, Response } from "express";

export const getPhotos = (
    req:Request<{}, unknown, {}, {photo?:string}>,
    res:Response<any>
):void => {
  
}