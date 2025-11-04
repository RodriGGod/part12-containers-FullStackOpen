// mongo/mongo-init.js
db = db.getSiblingDB('the_database');

db.createUser({
  user: 'the_username',
  pwd: 'the_password',
  roles: [{ role: 'readWrite', db: 'the_database' }]
});
