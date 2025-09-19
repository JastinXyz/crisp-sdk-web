import { CrispClass as Crisp } from "./index";

export default class CrispBot {
  private parent: Crisp;

  constructor(crisp: Crisp) {
    this.parent = crisp;
  }

  runScenario(name: string) {
    this.parent.createSingletonIfNecessary();

    window.$crisp.push(["do", "bot:scenario:run", [name]]);
  }
}
