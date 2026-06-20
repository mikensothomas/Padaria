import { Router } from "express";
import { OrderControllers } from "./src/controllers/controllersOrder.js";
import { UserController } from "./src/controllers/userController.js";
import { LoginController } from "./src/controllers/loginController.js";
import { productRegister } from "./src/controllers/controllerProducts.js";
import { isAuthentication } from "./src/controllers/controllerAuthenticate.js";
import { CreatePaymentIntentController } from "./src/controllers/stripe/CreatePaymentIntentController.js";
import cors from "cors";
import dotenv from "dotenv";

import {
  CategoryControllers,
  upload,
} from "./src/controllers/categoryController.js";
dotenv.config();

const routes = new Router();

routes.use(cors({ origin: "http://localhost:5173" }));

routes.get("/", (req, res) => {
  return res.status(200).json({ mensage: "Hello world" });
});

routes.post("/createNewUser", UserController.createUser);
routes.get("/getUser", UserController.getUsers);
routes.post("/loginUser", LoginController.login);
routes.post(
  "/productRegister",
  upload.single("path"),
  productRegister.createProduct
);

routes.put("/updateProducts/:id", upload.single("path"), productRegister.updateProduct);

routes.get("/getProducts", productRegister.getProduct);

routes.post(
  "/createCategory",
  upload.single("path"),
  CategoryControllers.createCategory
);

routes.get("/getCategory", CategoryControllers.getCategory);

routes.post(
  "/createOrder",
  isAuthentication.isAuthenticate,
  OrderControllers.createOrder
);
routes.get("/getOrder", OrderControllers.getOrders);
routes.put("/updateOrders/:id/status", OrderControllers.updateOrders);
routes.post("/create-payment-intent", CreatePaymentIntentController.store);

export default routes;
