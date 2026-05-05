const express = require("express");

const { ADMIN } = require("~root/constants/userTypes");
const postLogin = require("./controllers/users/login");
const postUser = require("./controllers/users/register");
const putUserDetails = require("./controllers/users/putUserDetails");
const authentication = require("./middlewares/authentication");
const authorise = require("./middlewares/authorisation");
const getUserTypes = require("./controllers/users/userTypes");
const putPassword = require("./controllers/password-recovery/putPassword");
const postRecoveryRequest = require("./controllers/password-recovery/postRecoveryRequest");
const healthcheck = require("./platform/healthcheck");
const getOrders = require("./controllers/orders/getOrders");
const getUsers = require("./controllers/users/getUsers");
const postUsers = require("./controllers/users/postUsers");
const postSignup = require("./controllers/users/postSignup");
const putUsers = require("./controllers/users/putUsers");
const deleteUsers = require("./controllers/users/deleteUsers");
const getWarehouses = require("./controllers/warehouses/getWarehouses");
const postWarehouses = require("./controllers/warehouses/postWarehouses");
const putWarehouses = require("./controllers/warehouses/putWarehouses");
const getCarts = require("./controllers/carts/getCarts");

const router = express.Router();

// USER MANAGEMENT
router.post("/login", postLogin);

router.post("/users/signup", postSignup);

router.post(
  "/register",
  authentication,
  authorise({ roles: [ADMIN] }),
  postUser
);

router.put("/edit/user", authentication, putUserDetails);

router.get("/user-types", getUserTypes);

router.post("/recovery-request", postRecoveryRequest);

router.put("/update-password/:shortcode", putPassword);

router.get("/healthcheck", healthcheck);

router.get("/orders", /*- TODO: auth middleware -*/ getOrders);
router.post("/users", authentication, authorise({ roles: [ADMIN] }), postUsers);
router.get("/users", authentication, authorise({ roles: [ADMIN] }), getUsers);
router.put("/users", authentication, authorise({ roles: [ADMIN] }), putUsers);
router.delete("/users", authentication, authorise({ roles: [ADMIN] }), deleteUsers);
router.get("/warehouses", /*- TODO: auth middleware -*/ getWarehouses);
router.post("/warehouses", /*- TODO: auth middleware -*/ postWarehouses);
router.put("/warehouses", /*- TODO: auth middleware -*/ putWarehouses);
router.get("/carts", /*- TODO: auth middleware -*/ getCarts);
module.exports = router;
