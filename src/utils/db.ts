import mongoose from "mongoose";
import { config } from "dotenv";
config();
export const ConnectDB = mongoose.connect(`${process.env.MONGO_LOCAL_URL}`);
// export const ConnectDB = mongoose.connect(`${process.env.MONGO_DOCKER_URL}`);