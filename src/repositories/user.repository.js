import { CrudRepository } from "./crud.repository.js";

class userRepository extends CrudRepository {
    constructor(){
        super("user")
    }
}

export {
    userRepository
}