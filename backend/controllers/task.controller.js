const taskService = require("../services/task.service");
const { successResponse } = require("../utils/apiResponse");

exports.createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask({
      ...req.body,
      user: req.user.id,
    });
    successResponse(res, "Task Created", task, 201);
  } catch (err) {
    next(err);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const result = await taskService.getTasks(req.query, req.user.id);
    successResponse(res, "Tasks Retrieved", result);
  } catch (err) {
    next(err);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(
      req.params.id,
      req.user.id
    );
    if (!task) throw { statusCode: 404, message: "Task Not Found" };
    successResponse(res, "Task Retrieved", task);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(
      req.params.id,
      req.user.id,
      req.body
    );
    if (!task) throw { statusCode: 404, message: "Task Not Found" };
    successResponse(res, "Task Updated", task);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await taskService.deleteTask(
      req.params.id,
      req.user.id
    );
    if (!task) throw { statusCode: 404, message: "Task Not Found" };
    successResponse(res, "Task Deleted");
  } catch (err) {
    next(err);
  }
};
