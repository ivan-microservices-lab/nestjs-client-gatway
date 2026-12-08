<p align="center">
  <img src=".github/organization-pic.jpg" width="150" alt="Organization Logo" />
</p>


## Description
This **API Gateway** serves as the single entry point for client applications interacting with our microservices architecture. It receives incoming client requests, handles routing, and forwards communication internally over **TCP** to backend microservices.

### Connected Microservices

* **[Products Microservice](https://github.com/ivan-microservices-lab/nestjs-product-ms) (TCP):** Handles product catalog management and queries.
* **[Orders Microservice](https://github.com/ivan-microservices-lab/nestjs-orders-ms) (TCP):** Manages order creation, lifecycle, and order-level operations.

### In Progress

* **Order Details Microservice:** Currently under development to handle granular line-item details associated with orders.
* **Payments Microservice:** Currently under development to process and track payment transactions.

<p align="center">
  <img src=".github/design.png"  alt="System Design" />
</p>

You can see the full organization [here](https://github.com/ivan-microservices-lab).


## Project setup

```bash
$ bun install
```

## Compile and run the project

```bash
# development
$ bun run start

# watch mode
$ bun run start:dev

# production mode
$ bun run start:prod
```


### Environment Variables

Copy the example environment file:

```bash
cp .env.template .env
```

## API Documentation

Interactive API documentation is available through Swagger UI.

Once the application is running, open:

**http://localhost:3000/api/docs**

Swagger lets you explore available endpoints, inspect request and response schemas, and execute requests directly from your browser.

## API Endpoints

Base URL: `http://localhost:3000/api`

### Products
| Method   | Endpoint        | Description              |
| -------- | --------------- | ------------------------ |
| `POST`   | `/products`     | Create a product         |
| `GET`    | `/products`     | Retrieve all products    |
| `GET`    | `/products/:id` | Retrieve a product by ID |
| `PATCH`  | `/products/:id` | Update a product         |
| `DELETE` | `/products/:id` | Delete a product         |

### Orders
| Method   | Endpoint        | Description              |
| -------- | --------------- | ------------------------ |
| `POST`   | `/orders`     | Create a order         |
| `GET`    | `/orders`     | Retrieve all order    |
| `GET`    | `/orders/:id` | Retrieve a order by ID |
| `PATCH`  | `/orders/:id` | Update a order         |
| `DELETE` | `/orders/:id` | Delete a order         |


For request parameters, payload schemas, and response details, refer to the Swagger documentation.

## License

[MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).