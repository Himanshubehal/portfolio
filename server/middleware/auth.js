import jwt from "jsonwebtoken"



function protect(req, res, next) {
    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({message: "Not authorised"})
    }

    const token = authHeader.split(" ")[1]
    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        if(decode.role !== "admin"){
            return res.status(403).json({message: "Admin only"})
        }
        next()
    } catch (error) {
        console.error(error)
        return res.status(401).json({message: "Invalid or expired token"})
    }
}

export default protect