import mongoose from "mongoose";
const connectDBs = async (DATABASE_URL) => {
    try {
        await mongoose.connect(DATABASE_URL)
        console.log("Database connection established successfully");
    } catch (error) {
        console.log(error);

    }
}
export default connectDBs;