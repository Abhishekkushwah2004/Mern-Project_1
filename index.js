const express = require('express');
const app = express();
const port = 8080;
const path = require('path');
const mongoose = require('mongoose');
const chats = require('./models/chats');
const methodOverride = require('method-override')

app.use(methodOverride('_method'));

async function main() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/Messanger');
        console.log('connected to database');
    } catch (err) {
        console.log(err);
    }
}

main()
    .then((res) => {
        console.log('Database connection established successfully: ');
    })
    .catch((err) => {
        console.log('Error connecting to database: ', err);
    })

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/chats', async (req, res) => {
    try {
        const chatsData = await chats.find({});
        res.render("chats.ejs", { chatsData });
    } catch (error) {
        console.log(error);
    }

});
app.get('/chats/new', async (req, res) => {
    res.render('newChat.ejs');
});
app.post('/chats/new', async (req, res) => {
    try {
        const {from,to,msg}=req.body;
        const newChat=new chats({
            from,
            to,
            msg,
            createdAt:new Date()
        });
        await newChat.save();
        res.redirect('/chats');
    }
    catch (err) {
        console.log(err);
    }
});

app.get('/chats/:id/edit', async (req, res) => {

    try{
        const {id}=req.params;
        const chatData=await chats.findById(id);
        if (!chatData) {
            return res.status(404).send("Chat not found");
        }
        res.render('editChat', { chatData });
    }
    catch(err){
        console.log(err);
    }

});

app.post('/chats/:id/edit',async(req,res)=>{
    try{
        const {id}=req.params;
        const {msg}=req.body;
        if(!msg || msg.length>50){
            return res.status(400).send("Invalid message. Message must be between 1 and 50 characters.");
        }
        await chats.findByIdAndUpdate(id,{msg});
        res.redirect('/chats');
    }
    catch(err){
        console.log(err);
    }
})

app.delete('/chats/:id',async(req,res)=>{
    try{
        const {id}=req.params;
        await chats.findByIdAndDelete(id);
        res.redirect('/chats');
    }
    catch(err){
        console.log(err);
    }
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});