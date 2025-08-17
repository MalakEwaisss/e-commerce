package com.example.aswe.demo.Controllers;

import com.example.aswe.demo.models.Customer;
import com.example.aswe.demo.Repository.CustomerRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Controller
@RequestMapping("/admin")
public class CustomerController {
    
    @Autowired
    private CustomerRepository customerRepository;
    
    // Serve the customers page
    @GetMapping("/customers")
    public String customersPage() {
        return "customers"; // loads customers.html
    }
    
    // Get all customers
    @GetMapping("/api/customers")
    @ResponseBody
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }
    
    // Get customer by ID
    @GetMapping("/api/customers/{id}")
    @ResponseBody
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {
        Optional<Customer> customer = customerRepository.findById(id);
        return customer.map(ResponseEntity::ok)
                      .orElse(ResponseEntity.notFound().build());
    }
    
    // Create new customer
    @PostMapping("/api/customers")
    @ResponseBody
    public ResponseEntity<?> createCustomer(@Valid @RequestBody Customer customer) {
        try {
            // Check if email already exists
            if (customerRepository.findByEmail(customer.getEmail()).isPresent()) {
                return ResponseEntity.badRequest()
                    .body(Map.of("error", "Email already exists"));
            }
            
            Customer savedCustomer = customerRepository.save(customer);
            return ResponseEntity.ok(savedCustomer);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "Failed to create customer: " + e.getMessage()));
        }
    }
    
    // Update customer
    @PutMapping("/api/customers/{id}")
    @ResponseBody
    public ResponseEntity<?> updateCustomer(@PathVariable Long id, @Valid @RequestBody Customer customer) {
        try {
            Optional<Customer> existingCustomer = customerRepository.findById(id);
            if (existingCustomer.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            // Check if email is being changed and if it already exists
            Customer existing = existingCustomer.get();
            if (!existing.getEmail().equals(customer.getEmail()) && 
                customerRepository.findByEmail(customer.getEmail()).isPresent()) {
                return ResponseEntity.badRequest()
                    .body(Map.of("error", "Email already exists"));
            }
            
            customer.setId(id);
            customer.setCreatedAt(existing.getCreatedAt()); // Preserve creation date
            Customer savedCustomer = customerRepository.save(customer);
            return ResponseEntity.ok(savedCustomer);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "Failed to update customer: " + e.getMessage()));
        }
    }
    
    // Delete customer
    @DeleteMapping("/api/customers/{id}")
    @ResponseBody
    public ResponseEntity<?> deleteCustomer(@PathVariable Long id) {
        try {
            if (!customerRepository.existsById(id)) {
                return ResponseEntity.notFound().build();
            }
            customerRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Customer deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "Failed to delete customer: " + e.getMessage()));
        }
    }
    
    // Search customers
    @GetMapping("/api/customers/search")
    @ResponseBody
    public List<Customer> searchCustomers(@RequestParam String q) {
        return customerRepository.searchCustomers(q);
    }
    
    // Filter customers by status
    @GetMapping("/api/customers/filter")
    @ResponseBody
    public List<Customer> filterCustomers(@RequestParam String status) {
        if ("all".equalsIgnoreCase(status)) {
            return customerRepository.findAll();
        }
        try {
            Customer.CustomerStatus customerStatus = Customer.CustomerStatus.valueOf(status.toUpperCase());
            return customerRepository.findByStatus(customerStatus);
        } catch (IllegalArgumentException e) {
            return customerRepository.findAll();
        }
    }
    
    // Get customer statistics
    @GetMapping("/api/customers/stats")
    @ResponseBody
    public Map<String, Object> getCustomerStats() {
        Map<String, Object> stats = new HashMap<>();
        
        long totalCustomers = customerRepository.count();
        long vipCustomers = customerRepository.countByStatus(Customer.CustomerStatus.VIP);
        long regularCustomers = customerRepository.countByStatus(Customer.CustomerStatus.REGULAR);
        long newCustomers = customerRepository.countByStatus(Customer.CustomerStatus.NEW);
        
        // Calculate active customers (customers with orders in last 90 days)
        LocalDateTime ninetyDaysAgo = LocalDateTime.now().minusDays(90);
        long activeCustomers = customerRepository.findAll().stream()
            .mapToLong(c -> c.getLastOrderDate() != null && c.getLastOrderDate().isAfter(ninetyDaysAgo) ? 1 : 0)
            .sum();
        
        BigDecimal totalRevenue = customerRepository.getTotalRevenue();
        BigDecimal averageCustomerValue = customerRepository.getAverageCustomerValue();
        
        stats.put("totalCustomers", totalCustomers);
        stats.put("activeCustomers", activeCustomers);
        stats.put("vipCustomers", vipCustomers);
        stats.put("regularCustomers", regularCustomers);
        stats.put("newCustomers", newCustomers);
        stats.put("totalRevenue", totalRevenue != null ? totalRevenue : BigDecimal.ZERO);
        stats.put("averageCustomerValue", averageCustomerValue != null ? averageCustomerValue : BigDecimal.ZERO);
        
        return stats;
    }
    
    // Get top spending customers
    @GetMapping("/api/customers/top-spenders")
    @ResponseBody
    public List<Customer> getTopSpenders(@RequestParam(defaultValue = "10") int limit) {
        List<Customer> topSpenders = customerRepository.findTopSpendingCustomers();
        return topSpenders.size() > limit ? topSpenders.subList(0, limit) : topSpenders;
    }
    
    // Update customer status
    @PatchMapping("/api/customers/{id}/status")
    @ResponseBody
    public ResponseEntity<?> updateCustomerStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            Optional<Customer> customerOpt = customerRepository.findById(id);
            if (customerOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            Customer customer = customerOpt.get();
            String statusStr = request.get("status");
            Customer.CustomerStatus newStatus = Customer.CustomerStatus.valueOf(statusStr.toUpperCase());
            
            customer.setStatus(newStatus);
            customerRepository.save(customer);
            
            return ResponseEntity.ok(Map.of("message", "Customer status updated successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "Failed to update customer status: " + e.getMessage()));
        }
    }
}
