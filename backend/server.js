const express =require("express")
const cors=require("cors")
const connectDb=require('./db')
const {User,Category,Task}=require("./schema")


const app=express()
app.use(cors())
app.use(express.json())

connectDb()

async function setUser(){
 const user = await User.findOne();
 if(user){
   USER_ID = user._id;
 }
}
setUser();



let USER_ID;

app.get('/seed',async(req,res)=>{

  const user =  await User.create({
        
        username:'satheesh',
        email:'satheesh@gmail.com'
    })
     USER_ID = user._id;

    await Category.insertMany([
        {name:'Work'},
        {name:"Personal"},
        {name:"Urgent"}
    ]);

    res.send('seed Added');
});

app.get('/api/categories',async(req,res)=>{
    const data = await Category.find();
    res.json(data)
})

app.post('/api/tasks',async(req,res)=>{
    const {title,category_id}=req.body
    await Task.create({
        title,
        category_id,
        user_id:USER_ID
    });
    res.json({msg:"Task Added"})
});

app.get('/api/tasks',async(req,res)=>{
    const category = req.query.category;
    let filter={user_id:USER_ID}
    if(category)filter.category_id = category;

    const tasks = await Task.find(filter).populate('category_id','name');

    const result = tasks.map(t=>({
        id:t._id,
        title:t.title,
        is_completed:t.is_completed,
        category:t.category_id?.name
    }))

    res.json(result)
})

app.put('/api/tasks/:id',async(req,res)=>{
    const task= await Task.findById(req.params.id)
    task.is_completed=!task.is_completed
    await task.save()
    res.json({msg:"Updated"})
})


app.delete('/api/tasks/:id',async(req,res)=>{
    await Task.findByIdAndDelete(req.params.id);
    res.json({msg:'deleted'})
})

app.listen(5000,()=>console.log('server Running'))