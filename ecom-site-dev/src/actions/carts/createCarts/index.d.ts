declare module "~root/actions/carts/createCarts" {
  export type Carts = { id: any; userId: any };

  export type CreateCartsArguments = Carts;

  export type CreateCartsResult = { insertedCartId: number };

  const createCarts: (args: CreateCartsArguments) => Promise<CreateCartsResult>;

  export = createCarts;
}
