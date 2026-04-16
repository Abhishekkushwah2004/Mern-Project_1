const express=required('express');
const app=express();
const port=8080;
const path=require('path');
const mongoose=require('mongoose');

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/Messanger');
}

main()
.then((res)=>{
    console.log('connected to database');
})
.catch((err)=>{
    console.log()
})

app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

