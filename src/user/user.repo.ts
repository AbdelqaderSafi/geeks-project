import baseRepo from "../shared/baseRepo";
import { UserModel } from "./user.model";
import { IUser } from "./user.entity";

class UserRepo extends baseRepo<IUser> {
  constructor() {
    super(UserModel);
  }

  findByEmail(email: string) {
    return this.findBy("email", email);
  }
}

export default new UserRepo();
