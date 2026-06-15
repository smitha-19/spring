package com.example.StudentCourse;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Courseid;
    private Long stdid;
    private String Coursename;
    public Course(){}
    public Course(String Coursename ){
        this.Coursename=Coursename;
    }

    public Long getId(){
        return stdid;
    }
    public Long getCourseId(){
        return Courseid;
    }
    public String getName(){
        return Coursename;
    }
}
