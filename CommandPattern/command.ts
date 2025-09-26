import ICommand from "./ICommand";

export class command implements ICommand {
  
  orderMap = new Map<number, string[]>();
  
  addOrderCommand = (dishes: string[] = []): number => {
    const orderId = this.orderMap.size + 1;
    this.orderMap.set(orderId, dishes);
    console.log(`Thank you, your orderId is::${orderId}`);
    return orderId;
  }

  trackingCommand = (orderId: number) => {
    console.log(`Order ${orderId} will be up to you! PLease wait for a minute!`)
  }

  deleteOrder = (orderId: number) => {
    this.orderMap.delete(orderId);
    console.log(`Order ${orderId} is deleted!!!`)
  }
}  