import { getDBConnection } from './db/db.js'

async function logTable() {
  const db = await getDBConnection()

  const tableName = 'users'

  try { 

    const table = await db.all(`SELECT * FROM ${tableName}`)
    console.table(table)

  } catch (err: unknown) {
    if(err instanceof Error) {
    console.error('Error fetching table:', err.message)
    }
  } finally {

    await db.close()

  }
}

logTable()