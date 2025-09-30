import { User } from "../generated/prisma";
import { BaseRepo } from "../shared/baseRepo";

class UserRepo extends BaseRepo<User> {
  constructor() {
    super("user");
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    return user;
  }
}

export default new UserRepo();
