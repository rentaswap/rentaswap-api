# Rentaswap Integration API

```yaml
openapi: 3.1.0
info:
  title: Rentaswap API
  description: Public API for querying the rentaswap order book and merchant webhooks.
  version: 1.0.0
servers:
  - url: https://api.rentaswap.com
    description: Production API
paths:
  /api/listings:
    get:
      summary: Get active listings
      description: Returns a paginated list of active subscription listings on the secondary market.
      parameters:
        - name: service
          in: query
          schema:
            type: string
        - name: sort
          in: query
          schema:
            type: string
            enum: [price_asc, price_desc, days_desc]
      responses:
        '200':
          description: A list of listings
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  properties:
                    id:
                      type: string
                    service:
                      type: string
                    ask_price_usdc:
                      type: number
                    days_left:
                      type: integer
  /api/stats:
    get:
      summary: Protocol Statistics
      description: Returns global protocol metrics including GMV and burn totals.
      responses:
        '200':
          description: Global stats
          content:
            application/json:
              schema:
                type: object
                properties:
                  gmv_usdc:
                    type: number
                  total_transfers:
                    type: integer
                  burned_tokens:
                    type: number
```
