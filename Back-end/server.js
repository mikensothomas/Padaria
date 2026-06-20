import app from "./app.js";
import { connectDB } from "./src/database/db.js";
import { syncDatabase } from "./src/models/models.js"
import dotenv from 'dotenv'
dotenv.config()

async function startServer() {
    await connectDB()
    await syncDatabase()

    app.listen(process.env.PORT, () => {
        console.log(`O servidor está rodando na na porta ${process.env.PORT}`)
    })
}

startServer()
