package com.example.ecomerse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class EcomController {
    @Autowired
    EcomRepository repo;
    @GetMapping("/cart")
    public List<Ecommerse>display(){
        return repo.findAll();
    }

    @PostMapping("/addcart")
    public String add(@RequestBody Ecommerse ecom){
        repo.save(ecom);
        return "Product added in cart...";
    }
}
