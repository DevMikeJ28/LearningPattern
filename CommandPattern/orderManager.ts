import command from "./ICommand";

export default class OrderManager {
  private dishes;

  constructor(dishes: string[]) {
    this.dishes = dishes;
  }

  executed = (command: command) => {
    const orderId = command.addOrderCommand(this.dishes);
    console.log(orderId)
    command.trackingCommand(orderId);
    command.deleteOrder(orderId);
  }
}