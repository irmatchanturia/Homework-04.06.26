const students = [
  {
    name: "ნიკა",
    age: 20,
    courses: [
      { name: "მათემატიკა", score: 85 },
      { name: "ფიზიკა", score: 92 },
      { name: "ქიმია", score: 78 },
    ],
  },
  {
    name: "მარიამი",
    age: 19,
    courses: [
      { name: "ბიოლოგია", score: 100 },
      { name: "ქიმია", score: 100 },
      { name: "ფიზიკა", score: 95 },
    ],
  },
  {
    name: "ლევანი",
    age: 21,
    courses: [
      { name: "ფიზიკა", score: 60 },
      { name: "ქიმია", score: 70 },
      { name: "მათემატიკა", score: 65 },
    ],
  },
  {
    name: "თათა",
    age: 20,
    courses: [
      { name: "მათემატიკა", score: 88 },
      { name: "ბიოლოგია", score: 90 },
      { name: "ფიზიკა", score: 92 },
    ],
  },
  {
    name: "გიორგი",
    age: 22,
    courses: [
      { name: "ფილოსოფია", score: 45 },
      { name: "ისტორია", score: 55 },
    ],
  },
];

// •  Nested filter + every: შექმენით მასივი სტუდენტებისგან,
// რომლებსაც ყველა კურსში მინიმუმ 70 ქულა აქვთ.

const results = students.filter((student) => {
  return student.courses.every((course) => course.score >= 70);
});

console.log(results);

// •  Map + reduce: თითო სტუდენტის ობიექტში დაამატეთ:
// •	averageScore — საშუალო ქულა ყველა კურსის მიხედვით.
// •	passedCourses — კურსების მასივი, სადაც ქულა ≥ 80.
const result = students.map((student) => {
  const totalScore = student.courses.reduce((acc, course) => {
    return acc + course.score;
  }, 0);

  const averageScore = totalScore / student.courses.length;

  const passedCourses = student.courses.filter((course) => {
    return course.score >= 80;
  });
  return {
    ...student,
    averageScore,
    passedCourses,
  };
});
console.log(result);

// •  Some + nested some: გადაამოწმეთ, არის თუ არა სტუდენტი,
//  რომელსაც კურსებში აქვს მინიმუმ ერთი 100 ქულა.

const res = students.some((student) => {
  return student.courses.some((course) => course.score == 100);
});

console.log(res);

// •  Every + nested every: გადაამოწმეთ, ყველა სტუდენტის
// კურსებიდან არის თუ არა მინიმუმ ერთი კურსი, სადაც ქულა ≥ 60.

const resul = students.every((student) => {
  return student.courses.some((course) => course.score >= 60);
});

console.log(resul);

//ForEach + complex printing: დაბეჭდეთ
// კონსოლში თითოეული სტუდენტის სრული ინფორმაცია ფორმატით:

students.forEach((student) => {
  console.log(`Name: ${student.name}, Age: ${student.age}`);

  student.courses.forEach((course) => {
    console.log(`${course.name}: ${course.score}`);
  });
});

