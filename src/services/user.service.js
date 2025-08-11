import { userRepository } from "../repositories/index.repository.js";

const userRepo = new userRepository();

async function createUser(data) {
    try {
        const user= await userRepo.create(data)
        return user
    } catch (error) {
        throw error
    }
}

export {
    createUser
}