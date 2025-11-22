const express = require('express')
const expressJoi = require('@escook/express-joi')
const userinfo_handler = require('../router_handler/userinfo.js')
const {
	update_userinfo_schema,
	update_password_schema,
	update_avatar_schema
} = require('../schema/user.js')

const router = express.Router()
router.get('/userinfo', userinfo_handler.getUserInfo)
router.post('/userinfo', expressJoi(update_userinfo_schema), userinfo_handler.updateUserInfo)
router.post('/updatepwd', expressJoi(update_password_schema), userinfo_handler.updatePassword)
router.post('/updateavatar', expressJoi(update_avatar_schema), userinfo_handler.updateAvatar)
module.exports = router
