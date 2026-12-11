const reatelimit = require("express-rate-limit");
const limiter = reatelimit({
    windowMs:1*60*1000,
    limit :500,
    message:{
        limit:50,
        message:{
            success:false,
            message:"To many requests try after Sometime"
        },
        standardHeaders:"draft-8",
        legacyHeaders:false
    }
})
module.exports= limiter;