import type { Request, Response } from "express";
import validator from 'validator'
import bcrypt from 'bcryptjs'
import { getDBConnection } from "../db/db";


export async function registerUser(req: Request, res: Response) {
    let { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(404).json({ error: 'All fields are required. ' })
    }

    username = username.trim()
    email = email.trim()

    if (!/^[a-zA-Z0-9_-]{1,20}$/.test(username)) {
        return res.status(400).json({ error: "invalid credentials" })
    }

    if (!validator.isEmail(email)) {
        return res.status(400).json({ error: 'invalid credentials' })
    }

    try {
        const db = await getDBConnection()

        const exsiting = await db.get(`SELECT id FROM users WHERE email = ? OR username = ?`, [email, username])

        if (exsiting) {
            return res.status(400).json({ error: 'email already in use try again' })
        }

        const hashed = await bcrypt.hash(password, 10)

        const result = await db.run(`INSERT INTO users (username, email, password) VALUES(?, ?, ?)`, [username, email, hashed])
        req.session.userId = result.lastID

        return res.status(201).json({ message: 'user successfully added' })

    } catch (error) {
        if (error instanceof Error) {
            console.error('Registration error:', error.message);
            return res.status(500).json({ error: 'error registering, please try again.' })
        }
    }
}

export async function loginUser(req: Request, res: Response) {

    let { email, password } = req.body

    if (!email || !password) {
        return res.status(404).json({ error: 'All fields are required.' })
    }

    try {
        const db = await getDBConnection()

        const user = await db.get(`SELECT * FROM users WHERE email = ?`, [email])

        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' })
        }

        const isValid = await bcrypt.compare(password, user.password)

        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' })
        }

        req.session.userId = user.id 
        return res.json({ message: 'Logged in'})     
    } catch(error) {
         if (error instanceof Error) {
            console.error('Registration error:', error.message);
            return res.status(500).json({ error: 'error registering, please try again.' })
        }
    }
}

export async function logoutUser(req: Request, res: Response) {
    req.session.destroy((error) => {
        if (error) {
            console.error('logout error', error)
            return res.status(500).json({ error: 'logout failed' })
        }

        res.clearCookie('connect.sid')
        return res.json({ message: 'user succesfully logged out' })
    })
}