import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export default function authentication(req,res,next) {
    const token = req.headers.authorization?.split(' ')[1];
    if(!token) {
        return res.status(401).json({message:"Unauthorized"});
    }

    jwt.verify(token, process.env.jwt_secret_key, (err, decoded) => {
        if(err) {
            return res.status(401).json({message:"Unauthorized"});
        }
        req.user = decoded;
        next();
    });
}