const auth = (req,res,next)=>{
    const token = req.cookies.token;

    if(!token){
        return res.redirect('/api/login');
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        req.user = decoded;
        next();
    }
    catch(err){
        return res.redirect('/api/login');
    }
}

module.exports = auth;