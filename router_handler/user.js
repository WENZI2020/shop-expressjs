const db = require('../db/index.js')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const config = require('../config.js')

exports.regUser = (req, res) => {
	const userinfo = req.body
	if (!userinfo.username || !userinfo.password) {
		return res.send({
			status: 1,
			message: '用户名或密码不能为空！'
		})
	}
	const sql = 'select * from ev_users where username=?'
	db.query(sql, [userinfo.username], (err, results) => {
		if (err) {
			return res.send({
				status: 1,
				message: err.message
			})
		}
		if (results.length > 0) {
			return res.send({
				status: 1,
				message: '用户名被占用，请更换其他用户名！'
			})
		}
	})
	const sql1 = 'insert into ev_users set ?'
	userinfo.password = bcrypt.hashSync(userinfo.password, 10)
	db.sql(sql1, {
		username: userinfo.username,
		pasword: userinfo.password
	}, (err, results) => {
		if (err) {
			return res.send({
				status: 1,
				message: err.message
			})
		}
		if (results.affectedRows != 1) {
			return res.send({
				status: 1,
				message: '注册用户失败，请稍后再试！'
			})
		}
		res.send({
			status: 0,
			message: '注册成功！'
		})
	})

}
exports.login = (req, res) => {
	const userinfo = req.body
	const sql = 'select * from ev_users where username=?'
	db.sql(sql, userinfo.username, (err, results) => {
		if (err) {
			return res.cc(err)
		}
		if (results.length !== 1) {
			return res.cc('登录失败！')
		}
		const compareResult = bcrypt.compareSync(userinfo.password, results[0].password)
		if (!compareResult) {
			return res.cc('登录失败！')
		}
		const user = {
			...results[0],
			password: '',
			user_pic: ''
		}
		const tokenStr = jwt.sign(user, config.jwtSecretKey, {
			expireIn: '10h'
		})
		res.send({
			status: 0,
			message: '登录成功！',
			token: 'Bearer' + tokenStr
		})
	})
}
