import app from "./app.ts";
import connectDB from "./db/DataBase.ts";

const port = process.env.PORT ?? "9001";

await connectDB();
const server = app.listen(port, () => {
  console.log(`Server listen on Prot : ${port}`);
});

process.on("uncaughtException", (err) => {
  console.log(`Error: ${err.message}`);
  console.log(`shutting down the server for handling UNCAUGHT EXCEPTION! 💥`);
});

// unhandled promise rejection
process.on("unhandledRejection", (err: Error) => {
  console.log(`Shutting down the server for ${err.message}`);
  console.log(`shutting down the server for unhandle promise rejection`);

  server.close(() => {
    process.exit(1);
  });
});
