package com.example.CoffeeOrder;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CoffeeService {
    private List<String> orders=new ArrayList<>();

    //business logic:add a coffee order
    public String orderCoffee(String type){
        orders.add(type);
        return "Order placed for:"+type;
    }
    //business logic:list all order
    public List<String> getOrders(){
        return orders;
    }
}
