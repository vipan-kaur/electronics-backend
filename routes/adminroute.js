const express=require("express")
const {signup,login,verify,update}=require("../controller/admin");

const router=express.Router();



/**
 * @swagger
 * /admin/signup:
 *   post:
 *     summary: User Signup
 *     description: Register a new user
 *     tags: [Auth]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - PhoneNo
 *               - password
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: Rahul Sharma
 *               email:
 *                 type: string
 *                 example: rahul@gmail.com
 *               PhoneNo:
 *                 type: string
 *                 example: "9876543210"
 *               password:
 *                 type: string
 *                 example: password123
 *               role:
 *                 type:string
 *                 example:admin
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Email already registered
 *       500:
 *         description: Server error
 */
router.post("/signup", signup);

/**
 * @swagger
 * /admin/signup:
 *   post:
 *     summary: User login
 *     description: User logs in using email and password
 *     tags: [Auth]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@gmail.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Login successful
 *       400:
 *         description: Invalid email or password
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.post("/login", login);

/**
 * @swagger
 * /admin/verify:
 *   post:
 *     summary: Verify user
 *     description: Verify user token or email
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               otp:
 *                 type: string
 *     responses:
 *       200:
 *         description: Verification successful
 *       401:
 *         description: Unauthorized
 */
router.post("/verify", verify);

/**
 * @swagger
 * /admin/update/{id}:
 *   put:
 *     summary: Update admin details
 *     tags: [auth]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               PhoneNo:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
router.put("/update",update)
module.exports=router