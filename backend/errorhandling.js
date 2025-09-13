const zod = require('zod');

const UserObject = zod.object({
    username: zod.string().max(20).min(3),
    password: zod.string().max(20).min(1)
});

const QuestionObject = zod.object({
    token: zod.string().min(1),
    question: zod.string().max(300).min(1)
});

module.exports = {
    UserObject,
    QuestionObject
};