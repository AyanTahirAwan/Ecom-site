declare module "~root/actions/users/removeUsers" {
  export type Users = { id: any };

  export type RemoveUsersArguments = Users;

  const removeUsers: (args: RemoveUsersArguments) => Promise<>;

  export = removeUsers;
}
