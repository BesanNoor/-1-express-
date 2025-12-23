// נור צובח 214459463
// לרה חורי 211565445
// 50-2
const express = require("express");
const app = express();
const port = 3000;

// Middleware שמדפיס Hello1 וממשיך לבקשה הבאה
function hello1(req, res, next) {
  console.log("Hello1");
  next();
}

// Middleware שמדפיס Hello2 וממשיך לבקשה הבאה
function hello2(req, res, next) {
  console.log("Hello2");
  next();
}

// טיפול בכל המסלולים שמתחילים ב־/users
// שני ה־middleware רצים לפני שליחת התגובה
app.use("/users", hello1, hello2, (req, res) => {
  res.send(`
      <html>
        <body>
          <h1>Users Area</h1>
          <p>This page is for all /users routes</p>
        </body>
      </html>
    `);
});

// טיפול בכל מסלול אחר (שאינו /users)
app.use(hello1, hello2, (req, res) => {
  res.send(`
      <html>
        <body>
          <h1>General Page</h1>
          <p>This is NOT a users route</p>
        </body>
      </html>
    `);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
