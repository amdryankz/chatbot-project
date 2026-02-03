const router = require("express").Router();
const mainRoutes = require("./mainRoutes");
const userRoutes = require("./userRoutes");
const errorHandler = require("../middlewares/errorHandler");

router.use("/users", userRoutes);
router.use("/main", mainRoutes);

router.use(errorHandler);

module.exports = router;
