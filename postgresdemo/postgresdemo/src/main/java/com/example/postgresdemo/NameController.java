package com.example.postgresdemo;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/names")
public class NameController {
    public final NameRepository repo;
    public NameController(NameRepository repo){
        this.repo=repo;
    }
    @GetMapping
    public List<Name> getAll(){
        return repo.findAll();
    }
    @PostMapping Name add(@RequestBody Name n){
        return repo.save(n);
    }
}

// entity class

@Entity
class Name{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    public Name(){}
    public Name(String name){
        this.name=name;
    }
    public Long getId(){
        return id;
    }
    public String getName(){
        return name;
    }
}

//Repository layer

@Repository
interface NameRepository extends JpaRepository<Name,Long>{}