declare module "~root/actions/users/createUsers" {
  export type Users = {
    id: any;
    role: any;
    status: any;
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
    createdAt?: Date;
  };

  export type CreateUsersArguments = Users;

  export type CreateUsersResult = { insertedUserId: any };

  const createUsers: (args: CreateUsersArguments) => Promise<CreateUsersResult>;

  export = createUsers;
}
