import app from "./src/app.js";
import { configDotenv } from "dotenv";

configDotenv();

const port = process.env.PORT || 5000

app.listen(port,()=>{
    console.log(`Server is running on ${port || 5000}`)
})