type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export class BaseApi {
  protected baseUrl: string = Cypress.env('apiUrl');

  // One common place for every API call - headers, auth, logging go here
  protected sendRequest<T = unknown>(
    method: HttpMethod,
    endpoint: string,
    body?: object,
    headers: Record<string, string> = {}
  ): Cypress.Chainable<Cypress.Response<T>> {
    return cy.request<T>({
      method,
      url: `${this.baseUrl}${endpoint}`,
      body,
      headers: { 'Content-Type': 'application/json', ...headers },
      failOnStatusCode: false, // so we can assert negative status codes
    });
  }

  protected get<T = unknown>(endpoint: string) {
    return this.sendRequest<T>('GET', endpoint);
  }

  protected post<T = unknown>(endpoint: string, body: object) {
    return this.sendRequest<T>('POST', endpoint, body);
  }

  protected put<T = unknown>(endpoint: string, body: object) {
    return this.sendRequest<T>('PUT', endpoint, body);
  }

  protected delete<T = unknown>(endpoint: string) {
    return this.sendRequest<T>('DELETE', endpoint);
  }
}
