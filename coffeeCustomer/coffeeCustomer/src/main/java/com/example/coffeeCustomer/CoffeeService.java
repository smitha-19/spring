package com.example.coffeeCustomer;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CoffeeService {
    private List<String> orders=new ArrayList<>();
    private int nextId = 1;

    //business logic:add a coffee order
    public String orderCoffee(Coffee coffee) {

        coffee.setId(nextId++);

        String order =
                "ID: " + coffee.getId() +
                        ", Customer: " + coffee.getCustomerName() +
                        ", Coffee: " + coffee.getCoffeeType();

        orders.add(order);

        return "Order placed for: " + order;
    }
    //business logic:list all order
    public List<String> getOrders(){
        return orders;
    }
}
