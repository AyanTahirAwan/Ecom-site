declare module "~root/actions/warehouses/createWarehouses" {
  export type Warehouses = {
    id: any;
    name?: string;
    location?: string;
    createdAt: any;
  };

  export type CreateWarehousesArguments = Warehouses;

  export type CreateWarehousesResult = { insertedWarehouseId: number };

  const createWarehouses: (
    args: CreateWarehousesArguments
  ) => Promise<CreateWarehousesResult>;

  export = createWarehouses;
}
