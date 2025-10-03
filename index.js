import express from "express";
const app = express();
const PORT = 3001;  
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello, World This is server two form remote server!");
})

app.get("/data", (req, res) => {
  res.json({ name: "John", age: 30, city: "New York" });
})

app.get("/info", (req, res) => {
  res.send("This is the info endpoint");
})


app.get("/xyz", (req, res) => {
  res.send("This is the info endpoint");
})

app.get("/devolper", (req, res) => {
  res.send("This is the devolper endpoint");
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})