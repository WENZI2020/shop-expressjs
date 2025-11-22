const express = require('express')
const expressJoi = require('@escook/express-joi')
const userHandler = require('../router_handler/user.js')
const {
	reg_login_schema
} = require('../schema/user.js')

const router = express.Router()
router.post('/reguser', expressJoi(reg_login_schema), userHandler.regUser)
router.post('/login', expressJoi(reg_login_schema), userHandler.login)
module.exports = router
