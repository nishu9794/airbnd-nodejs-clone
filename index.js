const express = require("express");
const app = express();
let port = 3000;
const mongoose = require("mongoose")
let path = require("path")
const List = require("./model/listing.js");
const methodOverride = require("method-override")
const { Console } = require("console");
const ejsMate = require("ejs-mate")
const Review = require("./model/review.js")
const session = require('express-session')
const flash = require("connect-flash")
const passport = require("passport")
const localstalegy = require("passport-local")
const user =require("./model/user.js")
const {IsLogin} = require("./midelware.js")




app.engine("ejs",ejsMate)
app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))
app.use(express.static(path.join(__dirname,"/public")))
app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"))

main().then((res)=>{
    console.log("data base connected")
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wand');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

app.get("/",(req,res)=>{
    res.send("working")
})
app.use(session({secret: "myscretcode"}));
const sessionption = {secret: "myscretcode",
  resave: false,
  saveUninitialized: true,
}
app.use(session(sessionption));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session())
passport.use(new localstalegy(user.authenticate()));
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser())





app.use((req, res, next)=>{
  res.locals.success = req.flash("success")
  res.locals.error = req.flash("error")
  next();
})

//index route
app.get("/listing",async(req,res)=>{
  const allist= await List.find({})
    res.render("./listings/index.ejs",{allist})
})
//new route
app.get("/listing/new",IsLogin,(req,res)=>{

 
  res.render("./listings/new.ejs")
})

//show route
app.get("/listing/:id", async(req,res)=>{
  let {id}= req.params
 const list=  await List.findById(id)
 res.render("./listings/show.ejs",{list})
});
//cretet route

app.post("/listings",(req,res,next)=>{
  try{
    const newlist = new List(req.body.listings)
    newlist.save().then((res)=>{
    
    })
    req.flash("success", "new listing create")
    res.redirect("/listing")
  }catch(err){
next(err)
  }
  
})
//edit route

app.get("/listings/:id/edit",IsLogin,async(req,res)=>{
  let {id}= req.params
  const listings=  await List.findById(id)

  res.render("./listings/edit.ejs",{listings})
})
//update
app.put("/listings/:id",async(req,res)=>{
  let {id}= req.params
    await List.findByIdAndUpdate(id,{...req.body.listings})
    req.flash("success", "list was update")
   res.redirect("/listing")
})
//delete route
app.delete("/listings/:id", IsLogin, async(req,res)=>{
let {id}= req.params;
 await List.findByIdAndDelete(id);
 req.flash("success", "list was delete")
 res.redirect("/listing")

})
// reviews route post method

app.get("/reviews", (req , res)=>{
//   let{id} =(req.body.review) ;
//   let newr = await Review.findById(id)

res.redirect("review was send")
// console.log(newr);


})

// app.get("/testlist",(req,res)=>{
//     let simplist = new List({
// title: "mst hostel",
// description: "buy on rent",
// image:"",
// price: 234,
// location: "salempur",
// country:"indaia"

//     })

// simplist.save().then((res)=>{
//     console.log(res)
// }).catch((err)=>{
//     console.log(err)
// })
// res.send("data is working")
// })
// singup page
app.get("/singup"  ,(req, res)=>{
 res.render("./users/singup.ejs")
})
//post singup
app.post("/singup", async(req , res)=>{
let{ username , email ,password} = req.body;
const nu = new user({ email , username});
const registeruser = await user.register(nu, password)
console.log(registeruser);
req.flash("success", "user is singup")
res.redirect("/listing")

})
//login
app.get("/login",(req,res)=>{
  res.render("./users/login.ejs")
})

//login post
app.post("/login",passport.authenticate("local",{
  failureRedirect: "/login",
  failureFlash: true
}),async(req,res)=>{
 req.flash("success","you are log in")
 res.redirect("./listing")
})
///logout
app.get("/logout",(req,res)=>{
  req.logout((err)=>{
    if(err){
      return next(err)
    }
    req.flash("success", "you are logout")
    res.redirect("./listing")
  })
})




app.use((err , req, res ,next)=>{
  res.send("sometyhing went wrong")
  console.log(err)
  
})
app.listen(port,(req,res)=>{
    console.log("server is connected")
})