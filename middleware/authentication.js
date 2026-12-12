import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export default function authentication(req,res,next) {
    const [scheme, token] = req.headers.authorization?.split(' ') ?? [];
    if(scheme !== 'Bearer' || !token) {
        return res.status(401).json({message:"Unauthorized"});
    }

    jwt.verify(token, process.env.jwt_secret_key, (err, decoded) => {
        if(err || !decoded?.id) {
            return res.status(401).json({message:"Unauthorized"});
        }
        req.user = decoded;
        next();
    });
}

export function requireAdmin(req, res, next) {
    if (req.user?.role !== "admin") {
        return res.status(403).json({ message: "Forbidden: Admin access required" });
    }
    next();
}
