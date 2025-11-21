module.exports.IsLogin = (req, res, next)=>{
    if  (!req.isAuthenticated()){
        req.flash("error","u must log in")
        return res.redirect("/login")
      } next();

}