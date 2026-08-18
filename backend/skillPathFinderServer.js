const express = require("express");
const cors = require("cors");
const resources = require("./data/resources");

const { connectDB, driver } = require("./config/skillPathDb");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const careerRoutes = require("./routes/skillPathCareerRoutes");
app.use("/careers", careerRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Skill Path Finder API Running");
});

// Get All Skills
app.get("/skills", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (s:Skill)
      RETURN s
    `);

    const skills = result.records.map(
      record => record.get("s").properties
    );

    res.json(skills);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  } finally {
    await session.close();
  }
});

// Reset Database
app.get("/reset", async (req, res) => {
  const session = driver.session();

  try {
    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    res.send("Database Cleared");

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  } finally {
    await session.close();
  }
});

// Get Skills For Career
app.get("/career/:name", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (c:Career {name:$career})-[:NEEDS]->(s:Skill)
      RETURN s
      `,
      {
        career: req.params.name
      }
    );

    const skills = result.records.map(
      record => record.get("s").properties
    );

    res.json(skills);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  } finally {
    await session.close();
  }
});

// Get Skill Details
app.get("/skill/:name", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (s:Skill {name:$skill})
      RETURN s
      `,
      {
        skill: req.params.name
      }
    );

    if (result.records.length === 0) {
      return res.status(404).json({
        message: "Skill not found"
      });
    }

    res.json(
      result.records[0].get("s").properties
    );

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  } finally {
    await session.close();
  }
});

// Get Skill Prerequisites
app.get("/skill/:name/prerequisites", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH path=
      (s:Skill {name:$skill})
      -[:REQUIRES*]->
      (p:Skill)

      RETURN DISTINCT p
      `,
      {
        skill: req.params.name
      }
    );

    const prerequisites = result.records.map(
      record => record.get("p").properties
    );

    res.json(prerequisites);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  } finally {
    await session.close();
  }
});

// Skill Gap Analyzer
app.post("/recommend", async (req, res) => {
  const session = driver.session();

  try {
    const { career, knownSkills } = req.body;

    const result = await session.run(
      `
      MATCH (c:Career {name:$career})-[:NEEDS]->(s:Skill)
      RETURN s
      `,
      { career }
    );

    const requiredSkills = result.records.map(
      record => record.get("s").properties.name
    );

    const missingSkills = requiredSkills.filter(
      skill => !knownSkills.includes(skill)
    );

    res.json({
      career,
      knownSkills,
      missingSkills
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  } finally {
    await session.close();
  }
});

// Roadmap Generator
app.get("/roadmap/:career", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (c:Career {name:$career})-[:NEEDS]->(s:Skill)
      OPTIONAL MATCH path=(s)-[:REQUIRES*]->(p:Skill)
      RETURN DISTINCT s,p
      `,
      {
        career: req.params.career
      }
    );

    const roadmap = [];

    result.records.forEach(record => {
      const skill = record.get("s");
      const prerequisite = record.get("p");

      if (skill) {
        roadmap.push(skill.properties.name);
      }

      if (prerequisite) {
        roadmap.push(prerequisite.properties.name);
      }
    });

    const uniqueRoadmap = [...new Set(roadmap)];

    res.json(uniqueRoadmap);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  } finally {
    await session.close();
  }
});

// Career Recommendation
app.post("/career-recommendation", async (req, res) => {
  const session = driver.session();

  try {
    const { skills } = req.body;

    const result = await session.run(`
      MATCH (c:Career)-[:NEEDS]->(s:Skill)
      RETURN c.name AS career,
      collect(s.name) AS requiredSkills
    `);

    const recommendations = [];

    result.records.forEach(record => {
      const career = record.get("career");
      const requiredSkills = record.get("requiredSkills");

      const matchedSkills = requiredSkills.filter(skill =>
        skills.includes(skill)
      );

      const score =
        (matchedSkills.length / requiredSkills.length) * 100;

      recommendations.push({
        career,
        score: Math.round(score)
      });
    });

    recommendations.sort(
      (a, b) => b.score - a.score
    );

    res.json(recommendations);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  } finally {
    await session.close();
  }
});

app.get("/graph-roadmap/:career", async (req, res) => {
  const session = driver.session();

  try {

    const result = await session.run(
      `
      MATCH (c:Career {name:$career})
      -[:NEEDS]->
      (s:Skill)

      OPTIONAL MATCH
      (s)-[:REQUIRES]->
      (p:Skill)

      RETURN s,p
      `,
      {
        career: req.params.career
      }
    );

    const nodes = [];
    const edges = [];

    const added = new Set();

    result.records.forEach(record => {

      const skill = record.get("s");
      const prerequisite = record.get("p");

      if (
        skill &&
        !added.has(skill.properties.name)
      ) {
        nodes.push({
          id: skill.properties.name,
          data: {
            label: skill.properties.name
          },
          position: {
            x: Math.random() * 500,
            y: Math.random() * 500,
          },
        });

        added.add(skill.properties.name);
      }

      if (
        prerequisite &&
        !added.has(prerequisite.properties.name)
      ) {
        nodes.push({
          id: prerequisite.properties.name,
          data: {
            label:
              prerequisite.properties.name
          },
          position: {
            x: Math.random() * 500,
            y: Math.random() * 500,
          },
        });

        added.add(
          prerequisite.properties.name
        );
      }

      if (skill && prerequisite) {
        edges.push({
          id:
            prerequisite.properties.name +
            "-" +
            skill.properties.name,

          source:
            prerequisite.properties.name,

          target:
            skill.properties.name,
        });
      }
    });

    res.json({
      nodes,
      edges,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  } finally {
    await session.close();
  }
});

app.get("/resources/:skill", (req, res) => {

  const skill =
  resources[req.params.skill];

  if (!skill) {
    return res.status(404).json({
      message: "No resources found"
    });
  }

  res.json(skill);
});

app.get("/dashboard/career-stats", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (c:Career)-[:NEEDS]->(s:Skill)
      RETURN c.name AS career,
      count(s) AS skills
    `);

    const data = result.records.map(record => ({
      name: record.get("career"),
      skills: record.get("skills").toNumber(),
    }));

    res.json(data);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  } finally {
    await session.close();
  }
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  await connectDB();
  console.log(`🚀 Server Running on Port ${PORT}`);
});