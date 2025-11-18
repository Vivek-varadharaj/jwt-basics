const { login, dashboard } = require('../controllers/main');
const express = require('express');
const router = express.Router();

const authenticationMiddleware = require('../middle_wares/authentication_middleware');

router.route('/login').post(login);
router.route('/dashboard').get(authenticationMiddleware, dashboard);

module.exports = router;
