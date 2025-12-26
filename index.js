import express from "express";

const app = express();

const PORT = 3000;
app.use(express.json());

//Challenge one
let teaData = [];
let nextId = 1;

// take data from user and add it in our database
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);
  res.status(201).send(newTea);
});

// show the list of all teas to the user
app.get("/teas", (req, res) => {
  res.status(200).send(teaData);
});
//
//user gave me id and we will gave him particular tea back
// Never destructure a primitive value
// Destructuring works ONLY with objects or array
app.get("/teas/:id", (req, res) => {
  const id = Number(req.params.id);

  const data = teaData.find((u) => u.id === id);
  if (!data) {
    res.status(401).send(`No data exist for this id: ${id}`);
  }
  res.status(200).send(data);
});

//update tea
app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    res.status(401).send(`No data exist for this id: ${id}`);
  }
  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;
  res.status(200).send(tea);
});

// delete tea
app.delete("/teas/:id", (req, res) => {
  const index = teaData.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).send("tea is not there");
  }

  teaData.splice(index, 1);
  res.status(204).send("deleted");
});

app.get("/", (req, res) => {
  res.send("You have done it");
});

app.listen(PORT, () => {
  console.log(`Server is runnig at PORT: http://localhost:${PORT}`);
});
