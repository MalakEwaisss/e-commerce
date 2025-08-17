package com.example.aswe.demo.Controllers;

import com.example.aswe.demo.models.Customer;
import com.example.aswe.demo.models.Order;
import com.example.aswe.demo.Repository.CustomerRepository;
import com.example.aswe.demo.Repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Controller
public class AnalyticsController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @GetMapping("/admin/analytics")
    public String analyticsPage(Model model) {
        // Fetch all orders and customers
        List<Order> orders = orderRepository.findAll();
        List<Customer> customers = customerRepository.findAll();

        // Calculate total revenue
        BigDecimal totalRevenue = orders.stream()
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Count orders
        int totalOrders = orders.size();

        // Count customers
        int totalCustomers = customers.size();

        // Conversion rate (example: orders/customers * 100)
        double conversionRate = totalCustomers > 0
                ? (double) totalOrders / totalCustomers * 100
                : 0.0;

        // Recent orders (last 30 days)
        long recentOrders = orders.stream()
                .filter(o -> o.getOrderDate().isAfter(LocalDateTime.now().minusDays(30)))
                .count();

        // Add attributes to Thymeleaf model
        model.addAttribute("totalRevenue", totalRevenue);
        model.addAttribute("totalOrders", totalOrders);
        model.addAttribute("totalCustomers", totalCustomers);
        model.addAttribute("conversionRate", conversionRate);
        model.addAttribute("recentOrders", recentOrders);

        return "analytics"; // loads analytics.html
    }
}
