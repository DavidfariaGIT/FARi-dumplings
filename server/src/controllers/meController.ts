import { getDBConnection } from "../db/db";
import type { Request, Response } from "express";

export async function getCurrentUser(req:Request, res:Response) {
    try {
        const db = await getDBConnection()

        if(!req.session.userId) {
            return res.json({isLoggedIn: false})
        }

        const user = await db.get(`SELECT username FROM users WHERE id = ?`, [req.session.userId])

        if (!user) {
            req.session.destroy(() => {})
            return res.json({ isLoggedIn: false })
        }

        return res.json({ isLoggedIn: true, username: user.username })

        
    } catch(error) {
    if(error instanceof Error) {
    console.error('getCurrentUser error:', error)
    res.status(500).json({ error: 'Internal server error' })
    }
    }
} 