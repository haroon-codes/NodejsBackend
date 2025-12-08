// // // server.js - Express version
// // const express = require("express");
// // const app = express();
// // const PORT = 3000;

// // // Basic route (much simpler than raw Node.js!)
// // app.get("/", (req, res) => {
// //   res.send(`
// //     <h1>Welcome to Express Server!</h1>
// //     <p>Much cleaner than raw Node.js!</p>
// //     <a href="/about">About Page</a>
// //   `);
// // });

// // app.get("/about", (req, res) => {
// //   res.send(`
// //     <h1>About Page</h1>
// //     <p>Express makes routing so easy!</p>
// //     <a href="/">Home</a>
// //   `);
// // });

// // // 404 handler
// // app.get("/*path", (req, res) => {
// //   res.status(404).send(`
// //     <h1>404 - Page Not Found</h1>
// //     <a href="/">Go Home</a>
// //   `);
// // });

// // app.listen(PORT, () => {
// //   console.log(`Server is running on http://localhost:${PORT}`);
// // });

// const express = require("express");
// const app = express();
// const PORT = 3000;

// app.get("/", (req, res) => {
//   res.send(`<h1>welcom to the express server</h1>
//     <p>much cleaner than raw node.js</p>
//     <a href="/about">go to about page</a>`);
// });

// const users = [
//   { id: 1, name: "john", email: "john@gmail.com" },
//   { id: 2, name: "jane", email: "jane@gmail.com" },
//   { id: 3, name: "bob", email: "bob@gmail.com" },
// ];

// app.get("/api/users", (req, res) => {
//   res.status(200);
//   res.json(users);
// });
// //get single user
// app.get("/api/users/:id", (req, res) => {
//   const userId = parseInt(req.params.id);
//   const user = users.find((u) => u.id === userId);

//   if (user) {
//     res.status(200).json(user);
//   } else {
//     res.status(404).json("couldn't find the user");
//   }
// });
// //get single user by name in the url
// app.get("/api/users/search/:name", (req, res) => {
//   const name = req.params.name.toLowerCase();
//   const filteredUser = users.find((u) => u.name === name.toLowerCase());
//   if (filteredUser) {
//     res.status(200).json(filteredUser);
//   } else {
//     res.json("user does not exist ");
//   }
// });

// app.get("/about", (req, res) => {
//   res.send(`<h1>welcome to the express.js server</h1>
//     <p>this is the about page</p>
//     <a href="/users">go to users</a>
//     <a href="/">go to home back</a>`);
// });

// app.get("/users", (req, res) => {
//   res.send(`<h1>users page</h1>`);
// });

// app.get("/users/:id", (req, res) => {
//   const userId = parseInt(req.params.id);
//   if (userId > 20) {
//     res.status(404).send(`<h1>${userId} is Not a valid user</h1>`);
//   } else {
//     res.send(`User:${req.params.id}`);
//   }
// });

// app.get("/*path", (req, res) => {
//   res.status(404).send(`<h1>page Not found </h1>
//       <a href="/">click to go home</a>`);
// });

// app.listen(PORT, () => {
//   console.log(`server is running on http://localhost:${PORT}`);
// });
