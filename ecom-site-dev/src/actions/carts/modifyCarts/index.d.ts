declare module "~root/actions/carts/modifyCarts" {
  export type Carts = { id: any; userId: any; userId?: any };

  export type ModifyCartsArguments = Carts;

  const modifyCarts: (args: ModifyCartsArguments) => Promise<>;

  export = modifyCarts;
}
