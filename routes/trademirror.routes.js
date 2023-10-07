module.exports = app => {
  const tradeMirror = require("../controllers/trademirror.controller.js");

  var router = require("express").Router();

  router.post("/save", tradeMirror.savingTrade);

  router.get("/getData/:isTraded?", tradeMirror.getAllTrades);

  router.post('/:tradeOpenPrice', tradeMirror.updateData)

  app.use("/api/trade", router);


};
