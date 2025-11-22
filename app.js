const express = require('express')
const cors = require('cors')
const joi = require('@hapi/joi')
const expressJWT = require('express-jwt')
const config = require('../config.js')
const userRouter = require('./router/user.js')
const userinfoRouter = require('./router/userinfo.js')
const artCateRouter = require('./router/artcate.js')
const articleRouter = require('./router/article.js')

const app = express()
app.use(cors())
app.use(express.urlencoded({
	extended: false
}))
app.use(expressJWT({
	secret: config.jwtSecretKey,
	algorithms: ['HS256']
}).unless({
	path: [/^\/api\//]
}))
app.use((req, res, next) => {
	res.cc = (err, status = 1) => {
		res.send({
			status,
			message: err instanceof Error ? err.message : err
		})
	}
	next()
})
app.use('/api', userRouter)
app.use('/my', userinfoRouter)
app.use('/my/artcate', artCateRouter)
app.use('/my/article', articleRouter)
app.use((err, req, res, next) => {
	if (err.name === 'UnauthorizedError') {
		return res.cc('身份认证失败！')
	}
	if (err instanceof joi.validationError) {
		return res.cc(err)
	}
	res.cc(err)
})
app.use('/uploads', express.static('./uploads'))
app.listen(8080)
