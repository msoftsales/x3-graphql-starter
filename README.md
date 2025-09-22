# x3-graphql-starter

A minimal **TypeScript GraphQL starter template** for Sage X3.  
This project provides a lightweight example to help you authenticate, connect, and interact with Sage X3 via GraphQL.

## 🚀 Getting Started

### 1. Install dependencies

```sh
npm i
```

### 2. Configure your Sage X3 Connected App

Follow the official [Sage X3 GraphQL Quick Start Guide](https://developer.sage.com/x3/graphql/quick-start/create-connected-app) to set up a connected app in your X3 environment.

Update the **`config.json`** file with your app credentials and environment details.

### 3. Run the starter

Once configuration is complete, start the program with:

```sh
npm run start admin SAGEX3_SEED "{}"
```

## 📂 Project Structure

- **`src/`** - Main TypeScript source files
- **`config.json`** - Application and environment configuration
- **`package.json`** - Project dependencies and scripts

## ✅ Notes

- Ensure that your Sage X3 instance is accessible and that the connected app is correctly configured with the required permissions.
- Replace `admin` and `SAGEX3_SEED` in the run command with valid credentials for your environment.
- The `{}` argument can be adjusted to include specific GraphQL queries or parameters as needed.

## 🔗 Resources

- [Sage X3 GraphQL Documentation](https://developer.sage.com/x3/graphql/)
- [Quick Start: Create a Connected App](https://developer.sage.com/x3/graphql/quick-start/create-connected-app)
