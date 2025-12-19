

const routerP = require("express").Router();
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/authMiddleware");


routerP.get("/", protect, async (req, res) => {
res.json(await Product.find());
});


routerP.post("/", protect, adminOnly, async (req, res) => {
res.status(201).json(await Product.create(req.body));
});


routerP.put("/:id", protect, adminOnly, async (req, res) => {
res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});


routerP.patch("/:id", protect, adminOnly, async (req, res) => {
res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});


routerP.delete("/:id", protect, adminOnly, async (req, res) => {
await Product.findByIdAndDelete(req.params.id);
res.json({ message: "Product deleted" });
});
/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product management APIs
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of products
 */

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Add a new product (Admin only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Product created
 */

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Delete product by ID (Admin only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product deleted
 */


module.exports = routerP