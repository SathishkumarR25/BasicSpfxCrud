import { WebPartContext } from "@microsoft/sp-webpart-base";

import { SPHttpClient, SPHttpClientResponse } from "@microsoft/sp-http";

export default class Service {
  private context: WebPartContext;

  private listname: string = "Basic%20Information";

  constructor(context: WebPartContext) {
    this.context = context;
  }

  public async getlistitems(): Promise<any[]> {
    const siteurl = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${this.listname}')/items`;
    const response: SPHttpClientResponse = await this.context.spHttpClient.get(
      siteurl,
      SPHttpClient.configurations.v1
    );
    const data = await response.json();
    return data.value as any[];
  }

  public async createlistitem(title: string, age: number): Promise<void> {
    const siteurl = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${this.listname}')/items`;
    const response = await this.context.spHttpClient.post(
      siteurl,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: "application/json;odata=nometadata",
          "content-type": "application/json;odata=nometadata",
        },
        body: JSON.stringify({ Title: title, Age: age }),
      }
    );
    if (response.ok) {
      const result = await response.json();
      console.log("Created:", result);
    }
  }

  public async updatelistitems(
    id: number,
    title: string,
    age: number,
    status: string
  ): Promise<void> {
    const siteurl = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${this.listname}')/items(${id})`;
    await this.context.spHttpClient
      .post(siteurl, SPHttpClient.configurations.v1, {
        headers: {
          Accept: "application/json;odata=nometadata",
          "Content-Type": "application/json;odata=nometadata",
          "IF-MATCH": "*",
          "X-HTTP-Method": "MERGE",
        },
        body: JSON.stringify({
          Title: title,
          Age: age,
          Status: status,
        }),
      })
      .then(async (res) => {
        if (res.ok) {
          console.log("Updated ...");
        }
      })
      .catch((err) => {
        console.log("Update Failed", err);
      });
  }

  public async deletelistitems(id: number): Promise<void> {
    const siteurl = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${this.listname}')/items(${id})`;
    await this.context.spHttpClient
      .post(siteurl, SPHttpClient.configurations.v1, {
        headers: {
          Accept: "application/json;odata=nometadata",
          "IF-MATCH": "*",
          "X-HTTP-Method": "DELETE",
        },
      })
      .then((res) => {
        if (res.ok) {
          console.log("Deleted ...");
        }
      })
      .catch(() => {
        console.log("Delete Failed");
      });
  }
}
