import { userService } from "../services/index.service.js"
import { StatusCodes }from "http-status-codes"

/**
 * POST : /user
 * req-body {name:"fake",email:"fake@mail.com",phone:"0000000000"}
 */
async function createUser(req,res) {
    try {
        const user= await userService.createUser({
           name:req.body.name,
           email:req.body.email,
           phone:req.body.phone
        });    
        return res.status(StatusCodes.CREATED).json({
            success:true,
            message:"successfully created user",
            data:user,
            error:{}
        })
    } catch (error) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:"something went wrong",
            data:{},
            error
        })
    }
}

export {
    createUser
}