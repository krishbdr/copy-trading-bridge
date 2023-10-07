module.exports = app => {
  const tradeMirror = require("../controllers/trademirror.controller.js");

  var router = require("express").Router();

  router.post("/save", tradeMirror.savingTrade);

  router.get("/getData/:isTraded?", tradeMirror.getAllTrades);

  // Retrieve all published Tutorials
  // router.get("/published", tutorials.findAllPublished);

  // Retrieve a single Tutorial with id
  // router.get("/:id", tutorials.findOne);

  // Update a Tutorial with id
  // router.put("/:id", tutorials.update);

  // Delete a Tutorial with id
  // router.delete("/:id", tutorials.delete);

  // Delete all Tutorials
  // router.delete("/", tutorials.deleteAll);

  app.use("/api/trade", router);


};
