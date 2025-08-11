import { prisma } from "../db/index.db.js"

class CrudRepository {
    constructor(model){
       this.model = prisma[model.toLowerCase()];
    }

    async create(data){
        try {
            const response = await this.model.create({data})
            return response
        } catch (error) {
            console.error("Create Error:", error)
            throw error
        }
    }

    async findMany(filter = {}) {
        try {
            return await this.model.findMany({ where: filter });
        } catch (error) {
            console.error("FindMany Error:", error);
            throw error;
        }
    }
}

export {
    CrudRepository
}