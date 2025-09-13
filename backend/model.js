const mongoose=require('mongoose');

// const UserSchema= new mongoose.Schema({
//     username:String,
//     password:String,
//     userid:Number
// });

const UserSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    role:String
});

const AdminSchema=new mongoose.Schema({
    username:String,
    password:String,
    adminid:Number
});

const QuizSchema= new mongoose.Schema({
    adminname:String,
    adminid:String
}); 

// const QuestionSchema =new mongoose.Schema({
//     quizid:String,
//     adminid:String,
//     questions:[{
//         _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
//         question:String,
//         option1:String,
//         option2:String,
//         option3:String,
//         option4:String,
//         answer:String
//     }]
// });

const QuestionSchema =new mongoose.Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
    adminname:String,
    title:String,
    questions:[{
        _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
        title:String,
        option1:String,
        option2:String,
        option3:String,
        option4:String,
        answer:String
    }]
})

const LeaderboardSchema = new mongoose.Schema({
    userId: String,
    name: String,
    score: Number,
    totalQuestions: Number
});


const LeaderboardModel=mongoose.model('leaderboard',LeaderboardSchema);


const UserModel =mongoose.model('user',UserSchema); 

const AdminModel =mongoose.model('admin',AdminSchema);

const QuizModel =mongoose.model('quiz',QuizSchema);

const QuestionModel =mongoose.model('questions',QuestionSchema);

module.exports = {
    UserModel,
    AdminModel,
    QuizModel,
    QuestionModel,
    LeaderboardModel
};

