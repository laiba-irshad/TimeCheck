
const eventTestService = require('../services/eventTest.service')

const getEventTests = async (req, res, next) => {
  try {
    const tests = await eventTestService.getEventTests(
      req.user.id,
      req.query.projectId
    )

    res.status(200).json({
      success: true,
      tests,
    })
  } catch (error) {
    next(error)
  }
}

const getEventTest = async (req, res, next) => {
  try {
    const test = await eventTestService.getEventTest(
      req.params.id,
      req.user.id
    )

    res.status(200).json({
      success: true,
      test,
    })
  } catch (error) {
    next(error)
  }
}

const createEventTest = async (req, res, next) => {
  try {
    const test = await eventTestService.createEventTest(
      req.user.id,
      req.body
    )

    res.status(201).json({
      success: true,
      message: 'Event-based test created successfully.',
      test,
    })
  } catch (error) {
    next(error)
  }
}

const updateEventTest = async (req, res, next) => {
  try {
    const test = await eventTestService.updateEventTest(
      req.params.id,
      req.user.id,
      req.body
    )

    res.status(200).json({
      success: true,
      message: 'Event-based test updated successfully.',
      test,
    })
  } catch (error) {
    next(error)
  }
}

const deleteEventTest = async (req, res, next) => {
  try {
    await eventTestService.deleteEventTest(
      req.params.id,
      req.user.id
    )

    res.status(200).json({
      success: true,
      message: 'Event-based test deleted successfully.',
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getEventTests,
  getEventTest,
  createEventTest,
  updateEventTest,
  deleteEventTest,
}
