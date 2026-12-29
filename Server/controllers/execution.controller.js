
const executionService = require('../services/execution.service')

const runTimeTest = async (req, res, next) => {
  try {
    const execution = await executionService.runTimeTest(
      req.params.testId,
      req.user.id
    )

    res.status(201).json({
      success: true,
      message: 'Time-based test executed successfully.',
      execution,
    })
  } catch (error) {
    next(error)
  }
}

const runEventTest = async (req, res, next) => {
  try {
    const execution = await executionService.runEventTest(
      req.params.testId,
      req.user.id,
      req.body
    )

    res.status(201).json({
      success: true,
      message: 'Event-based test executed successfully.',
      execution,
    })
  } catch (error) {
    next(error)
  }
}

const getExecutions = async (req, res, next) => {
  try {
    const executions = await executionService.getExecutions(
      req.user.id,
      req.query
    )

    res.status(200).json({
      success: true,
      executions,
    })
  } catch (error) {
    next(error)
  }
}

const getExecution = async (req, res, next) => {
  try {
    const execution = await executionService.getExecution(
      req.params.id,
      req.user.id
    )

    res.status(200).json({
      success: true,
      execution,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  runTimeTest,
  runEventTest,
  getExecutions,
  getExecution,
}
