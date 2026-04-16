const mongoose = require('mongoose');
const Chat = require('./models/chats');

async function seed() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/Messanger');
        console.log('connected to database');

        await Chat.insertMany([
            {
                from: 'Rohit',
                to: 'Rahul',
                msg: 'Hello Rahul',
                createdAt: new Date()
            },
            {
                from: 'nikhil',
                to: 'Rohit',
                msg: 'just a test msg',
                createdAt: new Date()
            },
            {
                from: 'aman',
                to: 'Rohit',
                msg: 'testing msg from aman to rohit',
                createdAt: new Date()
            }
        ]);

        console.log('chats inserted successfully');

        await mongoose.connection.close();

    } catch (err) {
        console.log(err);
    }
}

seed();