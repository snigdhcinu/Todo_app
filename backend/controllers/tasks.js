import Task from "../models/task.js";


// INDIVIDUAL TASK OPERATIONS

// TODO: @snigdh | implement get individual task
const getTask    = async (req, res) => {};

const createTask = async (req, res) => {
  const createdBy = req.user?.id || req.query?.createdBy;
  // TODO: @snigdh | add validation here.
  const body = _extractBody (req.body, "create");
  const doc  = Task.create ({createdBy, ...body });

  res.status(200).send({result: "Ok"});
};

const updateTask = async (req, res) => {
  const createdBy = req.user?.id || req.body?.createdBy;
  const { id } = req.params;

  if (!createdBy || !id) return res.status (500).json({ error: "createdBy or id missing"});
  const body   = _extractBody (req.body, "update");

  const updated = await Task.findOneAndUpdate(
    { _id: id, createdBy },
    { $set: req.body },
    { new: true }
  );

  if (!updated) return res.status(404).json({ error: 'Task not found' });
  res.json(updated);
};

const deleteTask = async (req, res) => {
  const createdBy = req.user?.id || req.query?.createdBy;
  const { id }    = req.params;

  if (!createdBy || !id) return res.status (500).json({ error: "createdBy or id missing"});

  const deleted = await Task.findOneAndDelete({ _id: id, createdBy });

  if (!deleted) return res.status(404).json({ error: 'Task not found' });
  res.status(200).send({result: "Ok"});
  //res.status(204).send({result: "Ok"});
};


// GROUPED TASK OPERATIONS

const getTasks = async (req, res) => {
  // TODO: @snigdh
  //  derive userId from auth; for now demo owner from query/header
  // add ability to sort.
  // add ability to filter.
  const createdBy = req.user?.id       || req.query?.createdBy;
  const sort      = req.query?.sort    || {};
  const filters   = req.query?.filters || {};

  const tasks = await Task.find(filters).sort(sort).lean();
  res.json(tasks);
};


// INTERNAL METHODS

// TODO: @snigdh | perform projection, data-validation, etc. here.
const _extractCreateBody = (obj) => {
  return {...obj};
}

const _extractUpdateBody = (obj) => {
  return {...obj};
}

const _extractBody = (obj, type) => {
  let result = {};
  if (!obj || !Object.keys(obj).length) return result;

  switch (type) {
    case "create":
      result = _extractCreateBody (obj);

      break;
    case "update":
      result = _extractUpdateBody (obj);

      break;
    default:
      break;
  }

  return result;
}

export {
    getTask,
    createTask,
    updateTask,
    deleteTask,
    getTasks,
};