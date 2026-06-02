/**
 * JWT authentication middleware (protect).
 *
 * Validates Bearer token, loads the user, rejects banned accounts, and
 * invalidates tokens issued before passwordChangedAt. Sets req.user (and
 * req.userId alias for legacy tracker code).
 */

const jwt = require('jsonwebtoken')
const prisma = require('../config/db')

module.exports = async (req, res, next) => {
  try {
    let token
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1]
    }

    if (!token) {
      return res.status(401).json({
        message: 'You are not logged in. Please log in to get access.'
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const currentUser = await prisma.user.findUnique({
      where: { id: decoded.userId }
    })

    if (!currentUser) {
      return res.status(401).json({
        message: 'The user belonging to this token no longer exists.'
      })
    }

    if (currentUser.isBanned) {
      return res.status(403).json({
        message: 'Your account has been banned. Please contact support.'
      })
    }

    if (currentUser.passwordChangedAt) {
      const changedTimestamp = parseInt(
        currentUser.passwordChangedAt.getTime() / 1000,
        10
      )
      if (decoded.iat < changedTimestamp) {
        return res.status(401).json({
          message: 'User recently changed password. Please log in again.'
        })
      }
    }

    req.user = currentUser
    req.userId = currentUser.id
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' })
  }
}
