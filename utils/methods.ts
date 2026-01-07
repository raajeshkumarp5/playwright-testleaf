import type { Page } from "playwright/test";

enum navTypes {
  GOTO = "goto",
  BACK = "back",
  FORWARD = "forward",
}

export class commonMethods {
  protected page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  public async navigations(type: navTypes, baseURL?: string): Promise<void> {
    switch (type) {
      case navTypes.GOTO:
        if (baseURL !== undefined) {
          await this.page.goto(baseURL);
        } else {
          throw new Error("baseURL is required for GOTO navigation");
        }
        break;

      case navTypes.BACK:
        await this.page.goBack();
        break;

      case navTypes.FORWARD:
        await this.page.goForward();
        break;
    }
  }
}
