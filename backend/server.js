const express=require('express');
const app=express()

const jwt=require('jsonwebtoken');

const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://vishnuprasad2016venugopal:lm5guDv5xopEfFmZ@cluster0.miyljse.mongodb.net/mentimeterupload?retryWrites=true&w=majority&appName=Cluster0');

const {UserModel,AdminModel,QuizModel,QuestionModel,LeaderboardModel}=require('./model');
const {UserObject,QuestionObject}=require('./errorhandling');
const {authenticateToken}=require('./middleware');

app.use(express.json())

// app.post('/adminsignup',function(req,res){
//     const response=UserObject.safeParse(req.body);
//     if(!response.success){
//         res.json({
//             "status":"error occured"
//         })
//     }
//     else{
//         const {username,password}=req.body;
//         AdminModel.findOne({username:username}).then((admin)=>{
//             if(admin){
//                 res.send({message:"already signed up"});
//             }
//             else{
//                 AdminModel.create({
//                     username:username,
//                     password:password
//                 }).then(()=>{
//                     res.send({message:"Admin signed up"})
//                 })
//             }  
//         })
//     }
// })

// app.post("/adminsignin",function(req,res){
//     const response=UserObject.safeParse(req.body);
//     if(!response.success){
//         res.json({
//             "status":"error occured"
//         })
//     }
//     else{
//         const {username,password}=req.body;
//         AdminModel.findOne({username:username,password:password}).then((admin)=>{
//             if(admin){
//                 const token=jwt.sign({username:admin.username,adminId:admin._id},"123random");
//                 res.send({token:token})
//             }
//             else{
//                 res.send({token:"not signed in"})
//             }
//         })
//     }
// });

// app.post('/createquiz',authenticateToken,function(req,res){
//     QuizModel.create({
//         adminname:req.username,
//         adminid:req.adminid
//     }).then((quiz)=>{
//         const token=jwt.sign({username:req.username,adminId:req.adminid,quizid:quiz._id},"123random");
//         res.send({token:token});
//     })
// })

// app.post('/addquestion',authenticateToken,function(req,res){
//     const {question,opt1,opt2,opt3,opt4,ans}=req.body;
//     const quizid = req.quizid;
//     QuestionModel.findOne({quizid:quizid}).then((quiz)=>{
//         if(quiz){
//             QuestionModel.findOneAndUpdate({quizid:quizid,adminid:req.adminid},{
//                 $push :{
//                     questions:{
//                         question:question,
//                         option1:opt1,
//                         option2:opt2,
//                         option3:opt3,
//                         option4:opt4,
//                         answer:ans
//                     }
//                 }
//             }).then(()=>{
//                 res.send("question added to quiz");
//             })
//         }
//         else{
//             QuestionModel.create({
//                 quizid:quizid,
//                 adminid:req.adminid,
//                 questions:[{
//                     question:question,
//                     option1:opt1,
//                     option2:opt2,
//                     option3:opt3,
//                     option4:opt4,
//                     answer:ans
//                 }]
//             }).then(()=>{
//                 res.send("Quiz made with first question");
//             })
//         }
//     })
// })

app.post('/gobackadmin',authenticateToken,function(req,res){
    const token=jwt.sign({username:req.username,adminId:req.adminid},"123random");
    res.send({token:token})
});

app.post('/usersignup',function(req,res){
    const response=UserObject.safeParse(req.body);
    if(!response.success){
        res.json({
            "status":"error occured"
        })
    }
    else{
        const {username,password}=req.body;
        UserModel.findOne({username:username}).then((user)=>{
            if(user){
                res.send({message:"already signed up"});
            }
            else{
                UserModel.create({
                    username:username,
                    password:password
                }).then(()=>{
                    res.send({message:"User signed up"})
                })
            }  
        })
    }
});

app.post("/usersignin",function(req,res){
    const response=UserObject.safeParse(req.body);
    if(!response.success){
        res.json({
            "status":"error occured"
        })
    }
    else{
        const {username,password}=req.body;
        UserModel.findOne({username:username,password:password}).then((user)=>{
            if(user){
                const token=jwt.sign({username:user.username},"123random");
                res.send({token:token});
            }
            else{
                res.send({token:"user not signed up"})
            }
        })
    }
});

app.post('/quizselect',function(req,res){
    const quizid=req.body.quizid;
    QuestionModel.findOne({quizid:quizid}).then((qbank)=>{
        res.send({
            question:qbank.questions,
            id:qbank._id
        })
    })
});


app.post('/signup',function(req,res){
    const {name,email,password,role}=req.body;
    UserModel.findOne({email:email}).then((user)=>{
        if(user){
            res.status(200).send({
                "message":"User already signed up"
            })
        }
        else{
            UserModel.create({
                name:name,
                email:email,
                password:password,
                role:role
            }).then(()=>{
                res.status(200).send({
                    "message":"Signup successful"
                })
            })
           
        }
    })
});

app.post('/signin',function(req,res){
    const {email,password}=req.body;
    UserModel.findOne({email:email,password:password}).then((user)=>{
        if(user){
            const jwt_token=jwt.sign({name:user.name,email:user.email,role:user.role},"123random")
            res.status(200).send({
                "token":jwt_token,
                "message":"Signin successful"
            })
        }
        else{
            res.status(400).send({
                "message":"not signed up"
            })
        }
    })
})

app.get('/profile',function(req,res){
    const authheader = req.headers['authorization'];
    const token = authheader && authheader.split(' ')[1];
    const decoded = jwt.verify(token, "123random");
    UserModel.findOne({name:decoded.name,email:decoded.email}).then((user)=>{
        if(user){
            res.status(200).send({
                "id":user._id,
                "name":user.name,
                "email":user.email,
                "role":user.role
            })
        }
    })
})

app.post('/quiz',function(req,res){
    const authheader = req.headers['authorization'];
    const token = authheader && authheader.split(' ')[1];
    const decoded = jwt.verify(token, "123random");
    UserModel.findOne({name:decoded.name,email:decoded.email,role:"ADMIN"}).then((user)=>{
        if(user){
            QuestionModel.create({
                title:req.body.title,
                questions:req.body.questions.map(u=>u)
            }).then((quiz)=>{
                res.send({
                    "quizId":quiz._id,
                    "message":"Quiz created successfully"
                })
            })
        }
        else{
            res.send({
                "message":"Not admin"
            })
        }
    })
});

app.get('/quiz/:quizid',function(req,res){
    const authheader = req.headers['authorization'];
    const token=authheader;
    // const token = authheader && authheader.split(' ')[1];
    const decoded = jwt.verify(token, "123random");
    const quizid=req.params.quizid;
    UserModel.findOne({name:decoded.name,email:decoded.email}).then((user)=>{
        if(user){
            QuestionModel.findOne({_id:quizid}).then((quiz)=>{
                res.status(200).json({
                    "id":quiz._id,
                    "title":quiz.title,
                    "questions":quiz.questions
                })
            })
        }
        else{
            res.status(400).json({
                "message":"wrong quizid"
            })
        }
    })
})

app.post('/quiz/:quizId/submit',function(req,res){
    const authheader = req.headers['authorization'];
    const token = authheader && authheader.split(' ')[1];
    const decoded = jwt.verify(token, "123random");
    const quizid=req.params.quizId;
    let count=0;
    UserModel.findOne({name:decoded.name,email:decoded.email}).then((user)=>{
         QuestionModel.findOne({_id:quizid}).then((quiz)=>{
         if (quiz) {
            const userAnswers = req.body.answers;

            userAnswers.forEach(g => {
                const q = quiz.questions.find(u => u._id.toString() === g.questionId);
                if (q && q.answer === g.selectedOption) {
                    count++;
                }
            });

            LeaderboardModel.create({
                "userId":user._id,
                "name":user.name,
                "score":count,
                "totalQuestions":req.body.answers.length
            })

            res.send({
                "score": count,
                "total": req.body.answers.length,
                "message": "Submission evaluated"
            }); 
         }       
    })
    })
})

app.get('/result/:quizId',function(req,res){
    const authheader = req.headers['authorization'];
    const token = authheader && authheader.split(' ')[1];
    const decoded = jwt.verify(token, "123random");
    const quizid=req.params.quizId;
    UserModel.findOne({name:decoded.name,email:decoded.email}).then((user)=>{
        LeaderboardModel.find().select('-_id -__v').sort({score:-1}).then((result)=>{
            res.send({
                "results":result
            }); 
        })
    })
})

app.listen(3000, () => {
    console.log("The server is on!!")
});