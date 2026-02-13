const Task = require("../models/task.model");

exports.createTask = async (data) => {
  return await Task.create(data);
};

exports.getTasks = async (query, userId) => {
  const { status, search, page = 1, limit = 10, sort = "desc" } = query;

  const filter = { user: userId };

  if (status) filter.status = status;
  if (search) filter.title = { $regex: search, $options: "i" };

  const skip = (page - 1) * limit;

  const tasks = await Task.find(filter)
    .sort({ createdAt: sort === "desc" ? -1 : 1 })
    .skip(skip)
    .limit(Number(limit));

  const total = await Task.countDocuments(filter);

  return {
    tasks,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
  };
};

exports.getTaskById = async (id, userId) =>
  Task.findOne({ _id: id, user: userId });

exports.updateTask = async (id, userId, data) =>
  Task.findOneAndUpdate({ _id: id, user: userId }, data, { new: true });

exports.deleteTask = async (id, userId) =>
  Task.findOneAndDelete({ _id: id, user: userId });
