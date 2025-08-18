package com.example.aswe.demo.Controllers;

import com.example.aswe.demo.models.Order;
import com.example.aswe.demo.Repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Controller
@RequestMapping("/admin")
public class OrderController {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @GetMapping("/orders")
    public String ordersPage() {
        return "orders"; // loads orders.html
    }
    
    @GetMapping("/api/orders")
    @ResponseBody
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    @GetMapping("/api/orders/{id}")
    @ResponseBody
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Optional<Order> order = orderRepository.findById(id);
        return order.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/api/orders/status/{status}")
    @ResponseBody
    public List<Order> getOrdersByStatus(@PathVariable String status) {
        return orderRepository.findByStatus(status.toUpperCase());
    }
    
    @GetMapping("/api/orders/search")
    @ResponseBody
    public List<Order> searchOrders(@RequestParam String query) {
        // Search by customer name, email, or order number
        List<Order> results = orderRepository.findByCustomerNameContainingIgnoreCase(query);
        if (results.isEmpty()) {
            results = orderRepository.findByCustomerEmailContainingIgnoreCase(query);
        }
        if (results.isEmpty()) {
            results = orderRepository.findByOrderNumberContainingIgnoreCase(query);
        }
        return results;
    }
    
    @PostMapping("/api/orders")
    @ResponseBody
    public Order createOrder(@Valid @RequestBody Order order) {
        // Generate order number if not provided
        if (order.getOrderNumber() == null || order.getOrderNumber().isEmpty()) {
            order.setOrderNumber(generateOrderNumber());
        }
        return orderRepository.save(order);
    }
    
    @PutMapping("/api/orders/{id}")
    @ResponseBody
    public ResponseEntity<Order> updateOrder(@PathVariable Long id, @Valid @RequestBody Order orderDetails) {
        Optional<Order> optionalOrder = orderRepository.findById(id);
        if (optionalOrder.isPresent()) {
            Order order = optionalOrder.get();
            order.setCustomerName(orderDetails.getCustomerName());
            order.setCustomerEmail(orderDetails.getCustomerEmail());
            order.setTotalAmount(orderDetails.getTotalAmount());
            order.setStatus(orderDetails.getStatus());
            order.setItemCount(orderDetails.getItemCount());
            order.setShippingAddress(orderDetails.getShippingAddress());
            order.setPaymentMethod(orderDetails.getPaymentMethod());
            order.setNotes(orderDetails.getNotes());
            return ResponseEntity.ok(orderRepository.save(order));
        }
        return ResponseEntity.notFound().build();
    }
    
    @PutMapping("/api/orders/{id}/status")
    @ResponseBody
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        Optional<Order> optionalOrder = orderRepository.findById(id);
        if (optionalOrder.isPresent()) {
            Order order = optionalOrder.get();
            order.setStatus(statusUpdate.get("status").toUpperCase());
            return ResponseEntity.ok(orderRepository.save(order));
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/api/orders/{id}")
    @ResponseBody
    public ResponseEntity<?> deleteOrder(@PathVariable Long id) {
        if (orderRepository.existsById(id)) {
            orderRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/api/orders/stats")
    @ResponseBody
    public Map<String, Object> getOrderStats() {
        Map<String, Object> stats = new HashMap<>();
        
        long totalOrders = orderRepository.count();
        long pendingOrders = orderRepository.countByStatus("PENDING");
        
        // Calculate monthly revenue (from start of current month)
        LocalDateTime startOfMonth = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        System.out.println(startOfMonth);
        BigDecimal monthlyRevenue = orderRepository.getTotalRevenueFromDate(startOfMonth);
        System.out.println(monthlyRevenue);
        if (monthlyRevenue == null) monthlyRevenue = BigDecimal.ZERO;
        
        stats.put("totalOrders", totalOrders);
        stats.put("pendingOrders", pendingOrders);
        stats.put("monthlyRevenue", monthlyRevenue);
        
        return stats;
    }
    
    private String generateOrderNumber() {
        return "ORD-" + System.currentTimeMillis();
    }
}
