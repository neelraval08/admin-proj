const { default: mongoose } = require("mongoose")

exports.connectDB = () => {
    mongoose.connect('mongodb+srv://rnwneelraval:neel08@neel.d7ntd.mongodb.net/?retryWrites=true&w=majority&appName=neel')
        .then(() => console.log("db connected👍")
            
        ).catch((err) => console.log(err))
}