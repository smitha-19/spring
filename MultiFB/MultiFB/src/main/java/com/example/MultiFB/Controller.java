package com.example.MultiFB;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class Controller {
    @Autowired
    private ServiceMulti service;
    @GetMapping("/multi/{num}")
    public String getTable(@PathVariable int num){
        return service.getMul(num);
    }
}
