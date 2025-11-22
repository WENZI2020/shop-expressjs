const express = require('express')
const expressJoi = require('@escook/express-joi')
const path = require('path')
const multer = require('multer')
const article_handler = require('../router_handler/article.js')
const {
	add_article_schema
} = require('../schema/article.js')

const router = express.Router()
const upload = multer({
	dest: path.join(__dirname, '../uploads')
})
router.post('/add', upload.single('cover_img'), expressJoi(add_article_schema), article_handler.addArticle)
module.exports = router
