import { User, NewUser } from "../../../../database/schema";

export interface IUserRepository {
    findById(id: string) : Promise<User | undefined>,
    findByEmail(email: string) : Promise<User | undefined>,
    create(data: NewUser) : Promise<User>,
    update(id: string, data: Partial<NewUser>) : Promise<User | undefined>,
    softDelete(id:string) : Promise<void>
}