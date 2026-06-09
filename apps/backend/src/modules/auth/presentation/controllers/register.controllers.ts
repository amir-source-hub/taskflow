import { Request, Response } from "express";
import { asyncHandler } from "../../../../shared/middleware/async-hanlder.middleware";
import { AppError } from "../../../../shared/errors";
import { ApiResponse } from "../../../../shared/utils/ApiResponse";

export const registerController = asyncHandler(async(req: Request, res: Response) => {
    const user = req.body;

    if (!user) throw new AppError("enter the inputs", 402,"INPUTS_EMPTY")
    
    // const existingUser = findUser(user.email);
    // if (!existingUser) throw new AppError("user exists, please login", 402,"USER_EXISTS")

    // hashedPass = bcrypt.hash(user, salt);
    // const newUser = createUser(user.name, user.email, user.hashedPass);

    // accessToken = newUser.sign({user.id, user.email}, jwtAccessSecret, Expire)
    // refreshToken = newUser.sign({user.id, user.email}, jwtRefreshSecret, Expire)

    
    // ApiResponse.created(res, newUser, "User Created Successfully")
});