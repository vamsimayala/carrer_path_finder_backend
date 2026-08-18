const { driver } = require("../config/skillPathDb");

const getCareers = async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (c:Career)
      RETURN c
    `);

    const careers = result.records.map(
      record => record.get("c").properties
    );

    res.json(careers);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  } finally {
    await session.close();
  }
};

module.exports = {
  getCareers
};