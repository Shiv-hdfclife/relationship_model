const Student = require("../models/Student");
const Profile = require("../models/Profile");

(async () => {
  console.time("OneToOne");

  await Student.deleteMany({});
  await Profile.deleteMany({});

  const student = await Student.create({
    name: "John Doe",
    email: "john@example.com",
    age: 21,
  });

  const profile = await Profile.create({
    bio: "A passionate learner.",
    hobbies: ["reading", "coding"],
    studentId: student._id,
  });

  // Fetch student with profile (populate)
  const result = await Student.findById(student._id)
    .populate({ path: "profile", select: "bio hobbies -_id" })
    .lean();

  console.log("Student with Profile:", result);
  console.timeEnd("OneToOne");
})();
