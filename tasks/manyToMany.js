const Student = require("../models/Student");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

(async () => {
  console.time("ManyToMany");

  await Student.deleteMany({});
  await Course.deleteMany({});
  await Enrollment.deleteMany({});

  const s1 = await Student.create({ name: "Alice", email: "alice@mail.com", age: 22 });
  const s2 = await Student.create({ name: "Bob", email: "bob@mail.com", age: 23 });

  const c1 = await Course.create({ title: "Node.js Basics", description: "Learn Node" });
  const c2 = await Course.create({ title: "MongoDB Mastery", description: "Learn MongoDB" });

  await Enrollment.insertMany([
    { studentId: s1._id, courseId: c1._id },
    { studentId: s1._id, courseId: c2._id },
    { studentId: s2._id, courseId: c2._id },
  ]);

  // 1️⃣ All courses a student is enrolled in
  const studentCourses = await Enrollment.find({ studentId: s1._id })
    .populate("courseId", "title description -_id")
    .lean();
  console.log("Courses for Alice:", studentCourses);

  // 2️⃣ All students enrolled in a course
  const courseStudents = await Enrollment.find({ courseId: c2._id })
    .populate("studentId", "name email -_id")
    .lean();
  console.log("Students in MongoDB Mastery:", courseStudents);

  console.timeEnd("ManyToMany");
})();
