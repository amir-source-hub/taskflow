import { InvalidCredentialsError, InvalidTokenError } from "../../infrastructure/errors/AuthErrors.errors";
import { IUserRepository } from "../../infrastructure/interfaces";
import { SafeUser } from "../dto";

export class GetCurrentUserUseCase {
    constructor(
        private readonly userRepository : IUserRepository,

    ) {}

    async me(userId: string) : Promise<SafeUser> {
        const user = await this.userRepository.findById(userId);
        if (!user) throw new InvalidCredentialsError();
        if(user.deletedAt) throw new InvalidTokenError();

        return { id: user.id, name: user.name, email: user.email };
    }
}