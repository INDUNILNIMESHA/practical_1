import Student from "../model/student.js";

export const getStudent = (req, res) => {
  Student.find()
    .then((students) => {
      res.json(students);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

export const createStudent = (req, res) => {
  const student = new Student(req.body);
  student.save()
    .then(() => {
      res.json({ message: "Student created successfully" });
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

export const deleteStudent = (req, res) => {
  Student.findByIdAndDelete(req.params.id)
    .then(() => {
      res.json({ message: "Student deleted successfully" });
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

export const updateStudent = (req, res) => {
  Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((student) => {
      res.json({ message: "Student updated successfully", student });
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};