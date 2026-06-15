package com.example.coffeeCustomer;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/coffee")
public class Controller {

    private CoffeeService coffeeService;

    public Controller(CoffeeService coffeeService) {
        this.coffeeService = coffeeService;
    }

    @PostMapping
    public String addCoffee(@RequestBody Coffee coffee) {
        return coffeeService.orderCoffee(coffee);
    }

    @GetMapping
    public List<String> getCoffee() {
        return coffeeService.getOrders();
    }
}