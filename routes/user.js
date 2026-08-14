const express = require("express");

const router = express.Router();

const {
    handleGetAllUesrs,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handelCreateNewUser, }
    = require("../controller/user")


router.route("/").get(handleGetAllUesrs).post( handelCreateNewUser);

router
    .route("/:id")
    .get(handleGetUserById)
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById);


module.exports = router