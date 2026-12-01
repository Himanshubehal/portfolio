import bcrypt from "bcryptjs"


console.log(await bcrypt.hash("myportfolio123", 10))