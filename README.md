# Node.js API

This is a Node.js API built with Express and TypeScript.

## Description

This API provides a solid foundation for building a scalable and maintainable backend service. It uses a layered architecture with controllers, services, and repositories to separate concerns and promote code reusability.

## Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file by copying the `.env.example` file and fill in the required environment variables.
4.  Build the project:
    ```bash
    npm run build
    ```

## Usage

To start the server, run the following command:

```bash
npm start
```

For development, you can use the following command to start the server with nodemon:

```bash
npm run dev
```

## Docker

To build the Docker image, run the following command:

```bash
docker build -t your-image-name .
```

To run the Docker container, run the following command:

```bash
docker run -p 3000:3000 your-image-name
```

If you are using docker-compose, you can use the following commands:

```bash
# To start the services
docker-compose up

# To start the services in detached mode
docker-compose up -d

# To stop the services
docker-compose down
```

## Scripts

-   `npm run dev`: Starts the server in development mode with nodemon.
-   `npm run build`: Compiles the TypeScript code to JavaScript.
-   `npm start`: Starts the server from the `dist` directory.
-   `npm test`: Runs the tests using Jest.
-   `npm run lint`: Lints the code using ESLint.
-   `npm run lint:fix`: Lints the code and fixes the issues automatically.

## Design Patterns

This project uses the following design patterns:

-   **Dependency Injection**: We use `tsyringe` to manage dependencies and inject them into our classes.
-   **Service Layer**: The business logic is encapsulated in services, which are injected into the controllers.
-   **Repository Pattern**: The project is structured to use the repository pattern for data access, although it is not fully implemented yet.
-   **Controller Pattern**: We use controllers to handle incoming requests and send responses.

## Packages

### Dependencies

-   `body-parser`: ^2.2.0
-   `compression`: ^1.8.1
-   `cors`: ^2.8.5
-   `dotenv`: ^17.2.2
-   `express`: ^5.1.0
-   `helmet`: ^8.1.0
-   `morgan`: ^1.10.1
-   `pg`: ^8.16.3
-   `reflect-metadata`: ^0.2.2
-   `sequelize`: ^6.37.7
-   `tsyringe`: ^4.10.0

### Dev Dependencies

-   `@types/compression`: ^1.8.1
-   `@types/cors`: ^2.8.19
-   `@types/express`: ^5.0.3
-   `@types/jest`: ^30.0.0
-   `@types/morgan`: ^1.9.10
-   `@types/node`: ^24.4.0
-   `@types/sequelize`: ^4.28.20
-   `@types/supertest`: ^6.0.3
-   `@types/validator`: ^13.15.3
-   `eslint`: ^9.35.0
-   `globals`: ^16.4.0
-   `jest`: ^30.1.3
-   `nodemon`: ^3.1.10
-   `sequelize-cli`: ^6.6.3
-   `supertest`: ^7.1.4
-   `ts-node`: ^10.9.2
-   `tsconfig-paths`: ^4.2.0
-   `typescript`: ^5.9.2
-   `typescript-eslint`: ^8.43.0