declare module "~root/actions/warehouses/removeWarehouses" {
  export type Warehouses = {
    id: any;
    name: string;
    location: string;
    createdAt: any;
  };

  export type RemoveWarehousesArguments = Warehouses;

  const removeWarehouses: (args: RemoveWarehousesArguments) => Promise<>;

  export = removeWarehouses;
}
