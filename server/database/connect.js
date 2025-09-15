const mongoose = require('mongoose'); //mongoose is a JS library that works with MongoDB

const connectDb = async () => { //an async function to prevent blocking
    try {
        const conn = await mongoose.connect(process.env.MONGO_STR, { //connect using connection string
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        //Display on console if connection is successful
        console.log(`Database successfully connected at ${conn.connection.host}`);

        // 🔥 Xóa index perDay_1 nếu có
        try {
            await mongoose.connection.db.collection("drugs").dropIndex("perDay_1");
            console.log("Dropped perDay_1 index");
        } catch (err) {
            console.log("No perDay_1 index to drop or already removed");
        }

    } catch (err) { //catch errors
        console.log(err);
        process.exit(1); //exit from the process on error
    }
};

module.exports = connectDb; //exports the connection function for use anywhere
