const express= require('express');
const routes = express.Router();

let pizzas = [
    {
        "id":1,
        "name": "Margherita",
        "description": "Classic pizza with tomato sauce, mozzarella, and basil",
        "price": 12.99,
        "category": "Vegetarian",
        "ingredients": ["tomato sauce", "mozzarella", "basil"],
        "available": true
    },
    {
        "id":2,
        "name": "Pepperoni",
        "description": "Popular pizza topped with pepperoni slices and cheese",
        "price": 14.99,
        "category": "Non-Vegetarian",
        "ingredients": ["tomato sauce", "mozzarella", "pepperoni"],
        "available": true
    },
    {
        "id":3,
        "name": "BBQ Chicken",
        "description": "Pizza with BBQ sauce, grilled chicken, red onions, and cilantro",
        "price": 15.99,
        "category": "Non-Vegetarian",
        "ingredients": ["BBQ sauce", "mozzarella", "grilled chicken", "red onions", "cilantro"],
        "available": false
    },
    {
        "id":4,
        "name": "Veggie Delight",
        "description": "Loaded with fresh vegetables like bell peppers, olives, and mushrooms",
        "price": 13.99,
        "category": "Vegetarian",
        "ingredients": ["tomato sauce", "mozzarella", "bell peppers", "olives", "mushrooms"],
        "available": true
    }
];

routes.post('/', (req, res) => {
    pizzas.push(
        {
            "id": req.query.id,
            "name": req.query.name,
            "description": req.query.description,
            "price": parseInt(req.query.price),
            "category": req.query.category,
            "ingredients": req.query.ingredients.split(","),
        "available": true
        }
    );
    res.send(`Pizza with name ${req.query.name} and id ${req.query.id} added successfully`);
});

routes.get('/',(req,res)=>{
    res.send(pizzas);
});

routes.get('/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const pizza = pizzas.filter(u => u.id === id );
    res.send(pizza);
});

routes.delete('/:id',(req,res) => {
    const id = parseInt(req.params.id);
    pizzas = pizzas.filter(u => u.id !== id);
    res.send(`Pizza with id ${id} deleted successfully`);
});

module.exports=routes;