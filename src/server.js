const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const app = require("./app");
const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(`server is running on port number ${port}`);
});
