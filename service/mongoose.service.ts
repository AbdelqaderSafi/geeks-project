import mongoose from "mongoose";
import { getEnvOrThrow } from "../utils/util";

mongoose
  .connect(getEnvOrThrow("MONGODB_URL"))
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("mongoose error:", error);
  });
