'use strict';
const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.json')[env];
const db = {};

let sequelize;

// Prioritize environment variables over configuration file values
const dbDatabase = process.env.DB_DATABASE || config.database;
const dbUsername = process.env.DB_USERNAME || config.username;
const dbPassword = process.env.DB_PASSWORD || config.password;
const dbHost = process.env.DB_HOST || config.host;
const dbPort = process.env.DB_PORT || config.port;

const sequelizeConfig = {
    ...config,
    host: dbHost,
    port: dbPort
};

if (config.use_env_variable) {
    sequelize = new Sequelize(process.env[config.use_env_variable], sequelizeConfig);
} else {
    sequelize = new Sequelize(dbDatabase, dbUsername, dbPassword, sequelizeConfig);
}

// model.js 자동 스캔
fs
    .readdirSync(__dirname)
    .filter(file => {
        return (file.indexOf('.') !== 0) && (file !== basename) && (file.slice(-3) === '.js');
    })
    .forEach(file => {
        const model = sequelize['import'](path.join(__dirname, file));
        db[model.name] = model;
    });

Object.keys(db).forEach(modelName => {
    if (db[modelName].associate) {
        db[modelName].associate(db);
    }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

// db.BBs = require('./bbs')(sequelize, Sequelize);

module.exports = db;
