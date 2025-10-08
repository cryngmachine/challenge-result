const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
  deleteStudent,
  
} = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
  //write your code
  const payload = {
    name: req.query.name,
    className: req.query.className,
    section: req.query.section,
    roll: req.query.roll,
  };
  const students = await getAllStudents(payload);
  res.json({ students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  //write your code
  const payload = req.body;
  const students = await addNewStudent(payload);
  res.json({ students });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  //write your code
  const payload = req.body;
  payload.userId = req.params.id;
  const students = await updateStudent({ ...payload });
  res.json({ students });
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  //write your code
  const students = await getStudentDetail(req.params.id);
  res.json({ students });
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  //write your code
  const userId = parseInt(req.params.id); // studente da modificare
  const status = req.body.status; // true/false
  const reviewerId = req.user.id;
  const students = await setStudentStatus({userId,reviewerId,status});
  res.json({ students });
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
  //write your code
  const students = await deleteStudent(req.params.id);
  res.json({ students });
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
  handleDeleteStudent
};
