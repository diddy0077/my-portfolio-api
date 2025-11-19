import express from 'express'
import router from './routes/routes.js'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 5000


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api', router)
app.listen(PORT,() => console.log(`Server running on PORT ${PORT}`))