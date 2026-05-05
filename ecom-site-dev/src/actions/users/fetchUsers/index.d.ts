declare module "~root/actions/users/fetchUsers" {
  export type Users = {
    role: any;
    status: any;
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
    createdAt: Date | null;
  };

  export type FetchUsersResult = {
    users: Users[];
  };

  export type FetchUsersArguments = { id: any };

  const fetchUsers: (args: FetchUsersArguments) => Promise<FetchUsersResult>;

  export = fetchUsers;
}
