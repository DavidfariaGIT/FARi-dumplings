import type { Request, Response } from "express";
import validator from 'validator'

export async function registerUser (req:Request, res:Response) {
    let {email, password} = req.body

    if(!email || !password) {
        return res.status(404).json({error: 'All fields are required. '})
    }

    email = email.trim()

    if(!validator.isEmail(email)) {
        return res.status(400).json({error: 'invalid credentials'})
    }

    console.log(req.body)
}