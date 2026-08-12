package com.example.StudentAndCourse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ControllerSC {
    @Autowired
    private StudentController student;

    @Autowired
    private CourseController course;

    @GetMapping("/studentandcourse")
    public String getSC(){
        String s= student.getStudent();
        String c= course.getCourse();
        return s+c;
    }
}
