import { Router, Request, Response } from "express";
import { UserController } from "./controller";

const router = Router();

/**
 * @openapi
 * /:
 *   get:
 *     summary: Welcome message
 *     description: Returns documentation URL or status.
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/", (request: Request, response: Response) => { response.send("User service is up") });


/**
 * @openapi
 * /user:
 *   post:
 *     summary: Create a new user
 *     responses:
 *       201:
 *         description: User created
 */
router.post("/user", UserController.CreateUser);

/**
 * @openapi
 * /users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: List of users
 */
router.get("/users", UserController.GetUsers);

/**
 * @openapi
 * /user/{id}:
 *   get:
 *     summary: Get user by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User found
 */
router.get("/user/:id", UserController.GetUserById);

/**
 * @openapi
 * /user/{id}:
 *   put:
 *     summary: Update user by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User updated
 */
router.put("/user/:id", UserController.UpdateUser);

/**
 * @openapi
 * /user/{id}:
 *   delete:
 *     summary: Delete user by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: User deleted
 */
router.delete("/user/:id", UserController.DeleteUser);

export default router;