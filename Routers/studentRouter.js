const router = require("express").Router()
const stController = require("../Controllers/userController")

router.get("/", stController.getHome)
router.get("/students/all", stController.getAllStudents)
router.get("/students/:studentID", stController.getOneStudent)
router.post("/students/one", stController.postCreateStudent)
router.put("/students/:studentId", stController.putUpdateStudent)
router.delete("/students/one/:studentId", stController.deleteStudent)

module.exports = router