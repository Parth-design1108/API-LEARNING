// PORT=3000
// import express from 'express';
// const app=express();
// app.get("/users",(req,res)=>{
//     res.json(users);
// })

// app.get("/api/users/:id",(req,res)=>{
//     const id= Number(req.params.id);
//     console.log(id);
     
//     if(id>users.length) return null;
//     const user=users.find((user)=>user.id === id) //user
//     res.json(user)
// })

// app.listen(PORT,()=>{
//     console.log("Server is running on",PORT);
// })


// import express from 'express';
// import users from './user.json' with {type: "json"};
// const PORT =8000;
// const app = express();

// app.get("/api/users",(req,res)=>{
//     res.send(users);
// })

// app.get("/api/users/:number",(req, res)=>{
//     const id=Number(req.params.number);
//     if(id>users.length) return res.status(400).json("user not found");
//     const user=users.find((user)=> user.id === id)
//     res.send(user);
// })

// app.get("/api/users/:first_name",(req, res)=>{
//     let filtered_data=users;
//     const{ first_name, last_name}  = req.query;

//     if(first_name){
//         filtered_data=users.find((user)=>user.first_name.toLowerCase()===first_name.toLowerCase())
//     }
//      if(last_name){
//         filtered_data=users.find((user)=>user.last_name.toLowerCase()===last_name_name.toLowerCase())
//     }
//     return res.json(filtered_data);
// })

// app.listen(PORT,()=>{
//     console.log("Server running on port",PORT);
// })


// import express from 'express';
// import users from './user.json' with {type: "json"};

// const PORT = 8000;

// const app = express();

// app.get("/api/users", (req, res) => {
//     let filtered_data = users;

//     const {first_name, last_name, email, gender, city} = req.query;

//     if(first_name){
//         filtered_data = users.filter((user) => user.first_name.toLowerCase() === first_name.toLowerCase())
//     }

//     if(last_name){
//         filtered_data = users.filter((user) => user.last_name.toLowerCase() === last_name.toLowerCase())
//     }

//     if(email){
//         filtered_data = users.filter((user) => user.email.toLowerCase() === email.toLowerCase())
//     }

//     if(gender){
//         filtered_data = users.filter((user) => user.gender.toLowerCase() === gender.toLowerCase())
//     }

//     if(city){
//         filtered_data = users.filter((user) => user.city.toLowerCase() === city.toLowerCase())
//     }

//     return res.json(filtered_data);
// });

// app.get("/api/users/:first_name", (req, res) => {
//     const first_name = req.query.first_name;

//     const user = users.find((user) => user.first_name === first_name);

//     if (!user) return res.status(400).json("User not found");

//     res.json(user);
// });

// import express from 'express';
// import users from './user.json' with {type: "json"};
// import fs from 'fs';
// import { stringify } from 'querystring';

// const PORT = 8000;

// const app = express();

// app.delete("/api/users/delete-user/:id", (req,res) => {
//     const id = Number(req.params.id);
//     console.log(id);

//     fs.readFile('./user.json', 'utf8', (err, data) => {
//         if(err){
//         console.error('Error reading file:', err)
//         return;
//         }

//         let jsonArray = JSON.parse(data);

//         const isExistUser = jsonArray.some((user) => user.id === id);

//         if(!isExistUser) 
//         {
//             return res.status(404).json("user not found");
//         }

//         jsonArray = jsonArray.filter((user) => user.id !== id);

//         fs.writeFile('./user.json', JSON.stringify(jsonArray), (err) => {
//             if (err) {
//                 console.error('Error writing file:', err);
//                 return;
//             }

//             console.log('File written successfully!');
//             res.json("user deleted successfully")
//         });
//     });
// });

// app.listen(PORT, () => {
//     console.log("Server is running on", PORT);
// });

// import express from 'express';
// import users from './user.json' with {type: "json"};
// import fs from 'fs';
// import { stringify } from 'querystring';

// const PORT = 8000;

// const app = express();
// app.use(express.urlencoded({extended:true}))

// app.post("/api/users/create-user", (req,res) => {
//     const body = req.body;
//     console.log(body);
//     users.push({id: users.length + 1, ...body});
//     console.log(users);
    

//     fs.writeFile('./user.json', JSON.stringify(users), (err) => {
//         if (err) {
//             console.error('Error writing file:', err);
//             return;
//         }
//         console.log('file written successfully!');
//         res.json("user created successfully")
//     });
// })

// app.listen(PORT, () => {
//     console.log("Server is running on", PORT);
// });


// import express from 'express';
// import users from './user.json' with {type: "json"};
// import fs from 'fs';
// import { stringify } from 'querystring';

// const PORT = 8000;

// const app = express();
// app.use(express.urlencoded({extended:true}))

// app.patch("/api/users/update-user/:id", (req,res) => {
//     const id = Number(req.params.id);
//     const body = req.body;
//     if(Object.keys(body).length>1) return res.status(400).json("not possible in patch request")
//     // console.log(id);

//     fs.readFile('./user.json', 'utf8', (err, data) => {
//         if(err){
//         console.error('Error reading file:', err)
//         return;
//         }

//         let jsonArray = JSON.parse(data);

//         const index = jsonArray.findIndex((user) => user.id === id);

//         if(index === -1){
//             return res.status(404).json("user not found");
//         }

//         jsonArray[index] = {...jsonArray[index], ...body}; 

//         fs.writeFile('./user.json', JSON.stringify(jsonArray), (err) => {
//             if (err) {
//                 console.error('Error writing file:', err);
//                 return;
//             }

//             console.log('File updated successfully!');
//             res.json("user updated successfully");
//         });
//     });
// });

// app.listen(PORT, () => {
//     console.log("Server is running on", PORT);
// });

// import express from 'express';
// import users from './user.json' with {type: "json"};
// import fs from 'fs';
// import { stringify } from 'querystring';

// const PORT = 8000;

// const app = express();
// app.use(express.urlencoded({extended:true}))

// app.put("/api/users/update-user/:id", (req,res) => {
//     const id = Number(req.params.id);
//     const body = req.body;
//     if(Object.keys(body).length<5) return res.status(400).json("not possible in put request")
    

//     fs.readFile('./user.json', 'utf8', (err, data) => {
//         if(err){
//         console.error('Error reading file:', err)
//         return;
//         }

//         let jsonArray = JSON.parse(data);

//         const index = jsonArray.findIndex((user) => user.id === id);

//         if(index === -1){
//             return res.status(404).json("user not found");
//         }

//         jsonArray[index] = {...jsonArray[index], ...body}; 

//         fs.writeFile('./user.json', JSON.stringify(jsonArray), (err) => {
//             if (err) {
//                 console.error('Error writing file:', err);
//                 return;
//             }

//             console.log('File updated successfully!');
//             res.json("user updated successfully");
//         });
//     });
// });

// app.listen(PORT, () => {
//     console.log("Server is running on", PORT);
// });

// import express from 'express'
// const PORT=8000;
// const app=express();
// const loginMiddleWare  =  function(req,res,next){
//     // console.log("login error");
//     // res.json("details not match")
//     // // next()
//     let loggedinDetails=true;

//     if(loggedinDetails){
//         console.log("user logged in ");
//         next()
//     }
//     else{
//         res.json("details not match")
//     }
// }
// const authMiddleWare  =  function(req,res,next){
//     console.log("authentication done");
//     next()
// }
// const validMiddleWare  = function(req,res,next){
//     console.log("validation done");
//     next()
// }

// app.use(loginMiddleWare)
// app.use(authMiddleWare)
// app.use(validMiddleWare)
// app.get("/profile",(req,res)=>{
//     console.log("profile page");
//     res.send("profile page")
// })

// app.listen(PORT, () => {
//     console.log("Server is running on", PORT);
// });


// import express from "express";
// const PORT = 5000;

// const app = express();

// // write a middleware
// const sampleMiddleware=(req,res,next)=>{
// // logic
//     console.log("Sample Middleware is here");
//     next()
// }
// // use a middleware
// app.use(sampleMiddleware)

// app.get("/login",(req,res)=>{
//     console.log("Login done");
//     res.send("Code Executed")
// })

// app.get("/logout",(req,res)=>{
//     console.log("logout done");
//     res.send("Code Executed")
// })

// app.listen(PORT,()=>{
//     console.log("Server Running on port",PORT);
// })

import express from "express";
const port = 6000;

const app = express();

const register = (req,res)=>{
    console.log("Register controller is here");
    res.send("code executed")
}

const sampleMiddleware=(req,res,next)=>{
    console.log("Sample middleware is here");
    next()
}

const authRouter = express.Router();
authRouter.route("/register").get(sampleMiddleware,register)

app.use("/api/auth",authRouter);


app.listen(port,()=>{
    console.log("Server running on port ");
    
})