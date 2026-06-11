import { db } from "../../../../database/connection";
import { eq } from "drizzle-orm";
import { users, NewUser, User } from "../../../../database/schema";
import { IUserRepository } from "../interfaces/IUserRepository";

export class DrizzleUserRepository implements IUserRepository {
    
    async findById(id: string): Promise<User | undefined> {
        const result = await db.select().from(users).where(eq(users.id, id)).limit(1)
        return result[0];
    }
    
    async findByEmail(email: string): Promise<User | undefined> {
        const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
        return result[0]
    }

    async create(data: NewUser): Promise<User> {
        const result = await db.insert(users).values(data).returning();
        return result[0];
    }

    async update(id: string, data: Partial<NewUser>): Promise<User | undefined> {
        const result = await db.update(users).set({...data, updatedAt: new Date()}).where(eq(users.id, id)).returning();
        return result[0];
    }

    async softDelete(id: string): Promise<void> {
        const result = await db.update(users).set({deletedAt:new Date()}).where(eq(users.id, id));
    }
}