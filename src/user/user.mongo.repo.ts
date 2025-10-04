import baseRepo from "../shared/baseRepo";
import { IUser } from "./user.entity";
import { UserModel } from "./user.model";

class UserRepo extends baseRepo<IUser> {
  constructor() {
    super(UserModel);
  }

  findByEmail(email: string) {
    return this.findBy("email", email);
  }
}

export default new UserRepo();
