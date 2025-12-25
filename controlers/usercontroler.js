const uuid = require("uuid")
let students = require("../database/studentDB")
module.exports = {
    getHome: (req, res) => {
        res.send("<h1>Home page</h1>")
    },
    getAllStudents: (req, res) => {
        res.send(students)
    },

    getOneStudent: (req, res) => {
        const idParam = req.params.studentID
        const response = students.find(student => student.id == idParam)
        res.send(response)
    },
    postCreateStudent: (req, res) => {
        const { name, age, group } = req.body
        let newStudent = {
            id: uuid.v4(),
            name,
            age,
            group

        }
        students.unshift(newStudent)
        res.send(newStudent)
    },
    putUpdateStudent: (req, res) => {
        const idParam = req.params.studentID
        const { name, age, group } = req.body
        let student = students.find(student => student.id == idParam)
        student.name = name || student.name
        student.age = age || student.age
        student.group = group || student.group
        res.send(student)
    },
    deleteStudent: (req, res) => {
        const idParam = req.params.studentId

        const index = students.findIndex(s => s.id == idParam)
        index === -1 && res.status(404).send("Student not found")

        const deletedStudent = students.splice(index, 1)
        res.send(deletedStudent[0])
    }



}