//package com.example.ConnectFB;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.CrossOrigin;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestBody;
//import org.springframework.web.bind.annotation.RestController;
//
//@RestController
//@CrossOrigin(origins = "http://localhost:3000")
//public class ControllerLogin {
//    @Autowired
//    private LoginRepository repo;
//
//    @PostMapping("/login")
//    public String login(@RequestBody UserLogin login) {
//
//        UserLogin user = repo.findByUsernameAndPassword(
//                login.getUsername(),
//                login.getPassword()
//        );
//
//        if (user != null) {
//            return "Login Successful";
//        }
//
//        return "Invalid Username or Password";
//    }
//}


