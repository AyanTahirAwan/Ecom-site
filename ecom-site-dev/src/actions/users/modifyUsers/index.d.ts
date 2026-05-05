declare module "~root/actions/users/modifyUsers" {
  export type Users = {
    id: any;
    role?: any;
    status?: any;
    firstName?: string;
    lastName?: string;
    email?: string;
    passwordHash?: string;
    createdAt?: Date;
  };

  export type ModifyUsersArguments = Users;

  const modifyUsers: (args: ModifyUsersArguments) => Promise<>;

  export = modifyUsers;
}
