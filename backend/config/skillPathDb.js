const neo4j = require("neo4j-driver");
require("dotenv").config();

const driver = neo4j.driver(
  process.env.DB_URI,
  neo4j.auth.basic(
    process.env.DB_USER,
    process.env.DB_PASSWORD
  )
);

const connectDB = async () => {
  try {
    await driver.verifyConnectivity();
    console.log("✅ CognoDB Connected");
  } catch (error) {
    console.log("❌ Database Connection Failed");
    console.log(error.message);
  }
};

module.exports = {
  driver,
  connectDB
};