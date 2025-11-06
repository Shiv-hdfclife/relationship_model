const Teacher = require("../models/Teacher");
const Course = require("../models/Course");

(async () => {
  console.time("OneToMany");

  await Teacher.deleteMany({});
  await Course.deleteMany({});

  const teacher = await Teacher.create({
    name: "Dr. Smith",
    subject: "Mathematics",
  });

  await Course.insertMany([
    { title: "Algebra 101", description: "Basics of Algebra", teacherId: teacher._id },
    { title: "Calculus I", description: "Differentiation & Integration", teacherId: teacher._id },
  ]);

  const result = await Teacher.findById(teacher._id)
    .populate({ path: "courses", select: "title description -_id" })
    .lean();

  console.log("Teacher with Courses:", result);
  console.timeEnd("OneToMany");
})();
