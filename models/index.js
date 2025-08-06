const mongoose = require('mongoose');
const env = process.env.NODE_ENV || 'development';
const {host, port, dbName} = require('./../config/mongoConfig.json')[env];

mongoose
.connect(`mongodb://${host}:${port}/${dbName}`)
.then(() => console.log('Connection to db OK'))
.catch(err => console.log(err));

module.exports.User = require('./user');
module.exports.Product = require('./product');
module.exports.Review = require('./review');
module.exports.Order = require('./order')