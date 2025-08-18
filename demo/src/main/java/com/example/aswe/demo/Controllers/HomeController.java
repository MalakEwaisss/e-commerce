package com.example.aswe.demo.Controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;


@Controller
public class HomeController {

    @GetMapping("/")
    public String homePage() {
        return "index"; // loads index.html
    }

    @GetMapping("/services")
    public String servicesPage() {
        return "services"; // loads services.html
    }

    @GetMapping("/contact")
    public String contactPage() {
        return "contact"; // loads contact.html
    }
  
    @GetMapping("/cart")
    public String cartPage() {
        return "cart"; // loads cart.html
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

        @GetMapping("/about")
        public String aboutPage() {
            return "about"; // loads about.html
        }

        @GetMapping("/login")
        public String loginPage() {
            return "login"; // loads login.html
        }

        @GetMapping("/product-details")
        public String productDetailsPage() {
            return "product-details"; // loads product-details.html
        }
}


