## Project Title: AD 311 Dog Facts API v1 Replica with NodeJS and ExpressJS
#### By: Amde Wubshet

### Breif Description: 
Build a simplified version of the Dog Facts API using Node.js and Express.js. This API will allow users to retrieve dog facts in JSON format.

### Commands: 
- *node app.js*: runs the server from the terminal at http://localhost:3000. There are three API end points
    - '/', set up a basic route so you can test if it's working
    - '/facts?number=x' returns the requested amount of facts, where 'x' is a positive number. Fun Fact: you can even request decimals values, and the script converts it to a integer. 
    - '/facts', returns all dog facts. 