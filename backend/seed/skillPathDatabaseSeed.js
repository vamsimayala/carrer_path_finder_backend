const { driver } = require("../config/skillPathDb");

const seedDatabase = async () => {
  const session = driver.session();

  try {

    await session.run(`
    MATCH (n)
    DETACH DELETE n
    `);

    await session.run(`
  CREATE (:Career {name:'Frontend Developer'})
  CREATE (:Career {name:'Backend Developer'})
  CREATE (:Career {name:'Full Stack Developer'})
  CREATE (:Career {name:'Data Analyst'})
  CREATE (:Career {name:'UI-UX Designer'})
  CREATE (:Career {name:'DevOps Engineer'})
  CREATE (:Career {name:'Cloud Engineer'})
  CREATE (:Career {name:'Mobile App Developer'})
  CREATE (:Career {name:'Machine Learning Engineer'})
  CREATE (:Career {name:'Cyber Security Analyst'})
`);

  await session.run(`
  CREATE (:Skill {name:'HTML', level:'Beginner', category:'Frontend'})
  CREATE (:Skill {name:'CSS', level:'Beginner', category:'Frontend'})
  CREATE (:Skill {name:'JavaScript', level:'Intermediate', category:'Frontend'})
  CREATE (:Skill {name:'React', level:'Intermediate', category:'Frontend'})
  CREATE (:Skill {name:'Bootstrap', level:'Beginner', category:'Frontend'})

  CREATE (:Skill {name:'Node.js', level:'Intermediate', category:'Backend'})
  CREATE (:Skill {name:'Express', level:'Intermediate', category:'Backend'})
  CREATE (:Skill {name:'MongoDB', level:'Intermediate', category:'Database'})
  CREATE (:Skill {name:'MySQL', level:'Intermediate', category:'Database'})

  CREATE (:Skill {name:'Git', level:'Beginner', category:'Tools'})
  CREATE (:Skill {name:'GitHub', level:'Beginner', category:'Tools'})

  CREATE (:Skill {name:'Python', level:'Intermediate', category:'Programming'})
  CREATE (:Skill {name:'Pandas', level:'Intermediate', category:'Data Science'})
  CREATE (:Skill {name:'NumPy', level:'Intermediate', category:'Data Science'})
  CREATE (:Skill {name:'Machine Learning', level:'Advanced', category:'AI'})

  CREATE (:Skill {name:'Figma', level:'Beginner', category:'Design'})
  CREATE (:Skill {name:'UI Design', level:'Intermediate', category:'Design'})
  CREATE (:Skill {name:'UX Research', level:'Intermediate', category:'Design'})

  CREATE (:Skill {name:'Docker', level:'Intermediate', category:'DevOps'})
  CREATE (:Skill {name:'AWS', level:'Intermediate', category:'Cloud'})
  CREATE (:Skill {name:'Kubernetes', level:'Advanced', category:'DevOps'})

  CREATE (:Skill {name:'React Native', level:'Intermediate', category:'Mobile'})

  CREATE (:Skill {name:'Linux', level:'Intermediate', category:'System'})
  CREATE (:Skill {name:'Networking', level:'Intermediate', category:'Security'})
  CREATE (:Skill {name:'Cyber Security', level:'Advanced', category:'Security'})
`);

    await session.run(`
      MATCH (html:Skill {name:'HTML'})
      MATCH (css:Skill {name:'CSS'})
      MATCH (js:Skill {name:'JavaScript'})
      MATCH (react:Skill {name:'React'})
      MATCH (node:Skill {name:'Node.js'})
      MATCH (express:Skill {name:'Express'})
      MATCH (mongo:Skill {name:'MongoDB'})

      CREATE (js)-[:REQUIRES]->(html)
      CREATE (js)-[:REQUIRES]->(css)

      CREATE (react)-[:REQUIRES]->(js)

      CREATE (node)-[:REQUIRES]->(js)

      CREATE (express)-[:REQUIRES]->(node)

      CREATE (mongo)-[:REQUIRES]->(node)
    `);

   await session.run(`

MATCH (frontend:Career {name:'Frontend Developer'})
MATCH (backend:Career {name:'Backend Developer'})
MATCH (fullstack:Career {name:'Full Stack Developer'})
MATCH (data:Career {name:'Data Analyst'})
MATCH (uiux:Career {name:'UI-UX Designer'})
MATCH (devops:Career {name:'DevOps Engineer'})
MATCH (cloud:Career {name:'Cloud Engineer'})
MATCH (mobile:Career {name:'Mobile App Developer'})
MATCH (ml:Career {name:'Machine Learning Engineer'})
MATCH (security:Career {name:'Cyber Security Analyst'})

MATCH (html:Skill {name:'HTML'})
MATCH (css:Skill {name:'CSS'})
MATCH (js:Skill {name:'JavaScript'})
MATCH (react:Skill {name:'React'})
MATCH (bootstrap:Skill {name:'Bootstrap'})
MATCH (node:Skill {name:'Node.js'})
MATCH (express:Skill {name:'Express'})
MATCH (mongo:Skill {name:'MongoDB'})
MATCH (mysql:Skill {name:'MySQL'})
MATCH (git:Skill {name:'Git'})
MATCH (github:Skill {name:'GitHub'})
MATCH (python:Skill {name:'Python'})
MATCH (pandas:Skill {name:'Pandas'})
MATCH (numpy:Skill {name:'NumPy'})
MATCH (mlskill:Skill {name:'Machine Learning'})
MATCH (figma:Skill {name:'Figma'})
MATCH (ui:Skill {name:'UI Design'})
MATCH (ux:Skill {name:'UX Research'})
MATCH (docker:Skill {name:'Docker'})
MATCH (aws:Skill {name:'AWS'})
MATCH (k8s:Skill {name:'Kubernetes'})
MATCH (rn:Skill {name:'React Native'})
MATCH (linux:Skill {name:'Linux'})
MATCH (network:Skill {name:'Networking'})
MATCH (cyber:Skill {name:'Cyber Security'})

CREATE (frontend)-[:NEEDS]->(html)
CREATE (frontend)-[:NEEDS]->(css)
CREATE (frontend)-[:NEEDS]->(js)
CREATE (frontend)-[:NEEDS]->(react)
CREATE (frontend)-[:NEEDS]->(bootstrap)

CREATE (backend)-[:NEEDS]->(node)
CREATE (backend)-[:NEEDS]->(express)
CREATE (backend)-[:NEEDS]->(mongo)
CREATE (backend)-[:NEEDS]->(mysql)
CREATE (backend)-[:NEEDS]->(git)

CREATE (fullstack)-[:NEEDS]->(react)
CREATE (fullstack)-[:NEEDS]->(node)
CREATE (fullstack)-[:NEEDS]->(express)
CREATE (fullstack)-[:NEEDS]->(mongo)
CREATE (fullstack)-[:NEEDS]->(git)

CREATE (data)-[:NEEDS]->(python)
CREATE (data)-[:NEEDS]->(pandas)
CREATE (data)-[:NEEDS]->(numpy)
CREATE (data)-[:NEEDS]->(mongo)

CREATE (uiux)-[:NEEDS]->(figma)
CREATE (uiux)-[:NEEDS]->(ui)
CREATE (uiux)-[:NEEDS]->(ux)

CREATE (devops)-[:NEEDS]->(docker)
CREATE (devops)-[:NEEDS]->(aws)
CREATE (devops)-[:NEEDS]->(k8s)
CREATE (devops)-[:NEEDS]->(linux)

CREATE (cloud)-[:NEEDS]->(aws)
CREATE (cloud)-[:NEEDS]->(docker)
CREATE (cloud)-[:NEEDS]->(linux)

CREATE (mobile)-[:NEEDS]->(react)
CREATE (mobile)-[:NEEDS]->(rn)
CREATE (mobile)-[:NEEDS]->(git)

CREATE (ml)-[:NEEDS]->(python)
CREATE (ml)-[:NEEDS]->(pandas)
CREATE (ml)-[:NEEDS]->(numpy)
CREATE (ml)-[:NEEDS]->(mlskill)

CREATE (security)-[:NEEDS]->(linux)
CREATE (security)-[:NEEDS]->(network)
CREATE (security)-[:NEEDS]->(cyber)

`);

    console.log("✅ Database Seeded Successfully");

  } catch (error) {
    console.log(error);
  } finally {
    await session.close();
    await driver.close();
  }
};

seedDatabase();