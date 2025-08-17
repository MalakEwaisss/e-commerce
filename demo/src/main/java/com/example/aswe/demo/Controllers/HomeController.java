package com.example.aswe.demo.Controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;


@Controller
public class HomeController {

    @GetMapping("/")
    public String homePage() {
        return "admin"; // this will load admin.html from src/main/resources/templates/
    }
  

    @GetMapping("/products")
    public String productsPage() {
        return "products"; // loads products.html
    }

    @GetMapping("/orders")
    public String ordersPage() {
        return "orders"; // loads orders.html
    }

    @GetMapping("/customers")
    public String customersPage() {
        return "customers"; // loads customers.html
    }

    @GetMapping("/analytics")
    public String analyticsPage() {
        return "analytics"; // loads analytics.html
    }
}


