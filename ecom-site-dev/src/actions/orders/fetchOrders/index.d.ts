declare module "~root/actions/orders/fetchOrders" {
  export type Orders = {
    status: any;
    total: any;
    userId: any;
    cartId: any | null;
  };

  export type FetchOrdersResult = {
    orders: Orders[];
  };

  export type FetchOrdersArguments = { id: any };

  const fetchOrders: (args: FetchOrdersArguments) => Promise<FetchOrdersResult>;

  export = fetchOrders;
}
