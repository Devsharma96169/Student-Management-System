
package com.example.student_management_system.controller;
import com.example.student_management_system.entity.Student;
import com.example.student_management_system.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
// @CrossOrigin(origins = "*")
@RequestMapping("/students")

public class StudentController {
    @Autowired
    private StudentService studentService;

    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable int id) {
        return studentService.getStudentById(id);
    }

 @PostMapping
public Student saveStudent(@RequestBody Student student) {
    return studentService.saveStudent(student);
}

    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable int id) {
        studentService.deleteStudent(id);
    }
    @PutMapping("/{id}")
public Student updateStudent(@PathVariable Integer id,
                             @RequestBody Student student){

    student.setId(id);

    return studentService.saveStudent(student);
}
}

