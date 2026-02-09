export function isLoggedIn(req,res,next)
{
  if(!req.session.user)
  {
    return res.status(401).send({mes:"Please login first"})
  }
  next();
}