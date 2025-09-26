// main.ts
import OrderManager from "./orderManager";
import { command } from "./command";

const main = () => {
  const orderManager = new OrderManager(["fish", "lemon"]);
  const cmd = new command();
  
  orderManager.executed(cmd);  
};

main();
