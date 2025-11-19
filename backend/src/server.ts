import app from "./app.ts";

const port = process.env.PORT ?? "9001";

app.listen(port, () => {
  console.log(`Server listen on Prot : ${port}`);
});
