const express=require('express');
const app=express();


let userRouter=require('../routes/users.route')
let taskRouter=require('../routes/tasks.router')
let projectsRouter=require('../routes/projects.route');
let authenticate=require('../middlewares/authenticate')

app.use(express.json())
app.use(authenticate)
app.use('api/users',userRouter);
app.use('api/tasks',taskRouter);
app.use('api/projects',projectsRouter);
app.listen(3000)