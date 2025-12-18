//PART ONE:
//////////////////////////////////////////////
const express = require('express');
const fs = require('node:fs');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.json());
const userpath = path.resolve("./users.json");

 //Q1. ADD USER:
app.post('/user', (req, res, next) => {
    const newUser = req.body;

    fs.readFile(userpath, "utf-8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Error reading file" });
        }

        let users = [];
        try {
            users = JSON.parse(data);
        } catch (parseErr) {
            users = [];
        }

        const emailExists = users.some(user => user.email === newUser.email);

        if (emailExists) {
            return res.status(400).json({ message: "Email already exists" });
        }

        users.push(newUser);

        fs.writeFile(userpath, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Error writing file" });
            }
            return res.status(201).json({ message: "User added successfully" });
        });
    });
});

//Q2. UPDATE:
app.patch('/user/:id', (req, res, next) =>{
    const userId = req.params.id;
    const updates = req.body;
    fs.readFile(userpath, "utf-8", (err, data) =>{
        if (err) return res.status(500).json({message: "Error reading file"})

            let users = [];
            try{
                users = JSON.parse(data)
            } catch{
                users = [];
            }

            const userIndex = users.findIndex(user => user.id === userId);
            if (userIndex === -1) return res.status(404).json({message: "User not found"});

            users[userIndex] = {...users[userIndex], ...updates};

            fs.writeFile(userpath, JSON.stringify(users, null, 2), err =>{
                if (err) return res.status(500).json({message:"Error writing file"});
                return res.json({message: "User updated successfully"});
            })
    })
})

//Q3. DELETE BY ID:
app.delete('/user/:id', (req, res, next) =>{
    const userId = req.params.id;

    fs.readFile(userpath, "utf-8", (err, data) =>{
        if (err) return res.status(500).json({message: "Error reading file"})

            let users = [];
            try{
                users = JSON.parse(data)
            } catch{
                users = [];
            }

            const newUsers = users.filter(user => user.id !== userId);
            if (newUsers.length === users.length) return res.status(404).json({message: "User not found"});

            fs.writeFile(userpath, JSON.stringify(newUsers, null, 2), err =>{
                if (err) return res.status(500).json({message:"Error writing file"});
                return res.json({message: "User deleted successfully"});
            })
    })
})

//Q4. GET USER BY NAME:
app.get('/user/getByName', (req, res, next) =>{
    const name = req.query.name;

    fs.readFile(userpath, "utf-8", (err, data) =>{
        if (err) return res.status(500).json({message: "Error reading file"});

        let users = [];
        try{
            users = JSON.parse(data)
        } catch{
            users = [];
        }

    const matchUsers = users.filter(user => user.name.toLowerCase() === name.toLowerCase());
    return res.json(matchUsers)
    })
})

//Q5. GET ALL USERS:
app.get('/user', (req, res, next) =>{

    fs.readFile(userpath, "utf-8", (err, data) =>{
        if (err) return res.status(500).json({message: "Error reading file"});

        let users = [];
        try{
            users = JSON.parse(data)
        } catch{
            users = [];
        }
    return res.json(users);
    })
})

//Q6. FILTER BY MINIMUM AGE:
app.get('/user/filter', (req, res, next) =>{
    const minAge = parseInt(req.query.minAge);

    fs.readFile(userpath, "utf-8", (err, data) =>{
        if (err) return res.status(500).json({message: "Error reading file"});

        let users = [];
        try{
            users = JSON.parse(data)
        } catch{
            users = [];
        }

    const filterUsers = users.filter(user => user.age >= minAge);
    return res.json(filterUsers);
    })
})

//Q7. GET USER BY ID:
app.get('/user/:id', (req, res, next) =>{
    const userId = req.params.id;

    fs.readFile(userpath, "utf-8", (err, data) =>{
        if (err) return res.status(500).json({message: "Error reading file"});

        let users = [];
        try{
            users = JSON.parse(data)
        } catch{
            users = [];
        }

    const user = users.find(user => user.id === userId );
    if (!user) return res.status(404).json({message: "User not found"});
    return res.json(user);
    })
})




app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
