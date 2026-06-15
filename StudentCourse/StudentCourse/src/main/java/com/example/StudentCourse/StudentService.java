package com.example.StudentCourse;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {
    public final StudentRepository repo;
    public final CourseRepository Repo;
    public StudentService(StudentRepository repo,CourseRepository Repo) {
        this.repo=repo;
        this.Repo=Repo;
    }
    public List<Student> getAllStudent(){
        return repo.findAll();
    }
    public List<Course> getAllCourse(){
        return Repo.findAll();
    }
    Student addStudent(Student s){
        return repo.save(s);
    }
    Course addCourse(Course c){
        return Repo.save(c);
    }
}
