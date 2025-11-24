const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret_dev';
module.exports = function auth(req, res, next){
  const h = req.headers.authorization;
  if(!h) return res.status(401).json({ error: 'No token' });
  const parts = h.split(' ');
  if(parts.length !== 2) return res.status(401).json({ error: 'Bad auth header' });
  const token = parts[1];
  try{
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch(e){
    return res.status(401).json({ error: 'Invalid token' });
  }
};
