export default interface Command {
  addOrderCommand: (dishes: string[]) => number;
  trackingCommand: (orderId: number) => void;
  deleteOrder: (orderId: number) => void;
}