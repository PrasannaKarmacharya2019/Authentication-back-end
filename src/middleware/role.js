export function isadmin(req,res,next)
{
if(req.session.user.role!=="admin") {
    return res.status(401).send({mes:"Unauthorized User"});
}
next();
}