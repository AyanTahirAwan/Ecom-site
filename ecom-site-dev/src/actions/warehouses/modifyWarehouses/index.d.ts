declare module "~root/actions/warehouses/modifyWarehouses" {
  export type Warehouses = {
    id: any;
    name: string;
    location: string;
    createdAt: any;
    name?: string;
    location?: string;
  };

  export type ModifyWarehousesArguments = Warehouses;

  const modifyWarehouses: (args: ModifyWarehousesArguments) => Promise<>;

  export = modifyWarehouses;
}
