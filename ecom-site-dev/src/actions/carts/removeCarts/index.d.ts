declare module "~root/actions/carts/removeCarts" {
  export type Carts = { id: any; userId: any };

  export type RemoveCartsArguments = Carts;

  const removeCarts: (args: RemoveCartsArguments) => Promise<>;

  export = removeCarts;
}
