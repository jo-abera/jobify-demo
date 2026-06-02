/**
 * Application tracker routes — maps /api/tracker/* to tracker.controller.
 * All endpoints require auth; data is scoped to req.userId in the controller.
 */

const router = require('express').Router()
const ctrl = require('../controllers/tracker.controller')
const auth = require('../middleware/auth.middleware')

router.get('/', auth, ctrl.getSavedJobs)
router.post('/', auth, ctrl.saveJob)
router.patch('/:id', auth, ctrl.updateStatus)
router.delete('/:id', auth, ctrl.removeJob)

module.exports = router
