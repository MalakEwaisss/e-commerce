package com.example.aswe.demo.Repository;

import com.example.aswe.demo.models.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
    
    // Find by email
    Optional<Customer> findByEmail(String email);
    
    // Find by status
    List<Customer> findByStatus(Customer.CustomerStatus status);
    
    // Search customers by name or email
    @Query("SELECT c FROM Customer c WHERE " +
           "LOWER(c.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(c.email) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<Customer> searchCustomers(@Param("searchTerm") String searchTerm);
    
    // Find VIP customers
    List<Customer> findByStatusOrderByTotalSpentDesc(Customer.CustomerStatus status);
    
    // Find customers by total spent range
    List<Customer> findByTotalSpentBetween(BigDecimal minAmount, BigDecimal maxAmount);
    
    // Find customers who joined after a certain date
    List<Customer> findByJoinDateAfter(LocalDateTime date);
    
    // Find customers with no recent orders
    @Query("SELECT c FROM Customer c WHERE c.lastOrderDate IS NULL OR c.lastOrderDate < :cutoffDate")
    List<Customer> findInactiveCustomers(@Param("cutoffDate") LocalDateTime cutoffDate);
    
    // Count customers by status
    long countByStatus(Customer.CustomerStatus status);
    
    // Get top spending customers
    @Query("SELECT c FROM Customer c ORDER BY c.totalSpent DESC")
    List<Customer> findTopSpendingCustomers();
    
    // Get customers with most orders
    @Query("SELECT c FROM Customer c ORDER BY c.orderCount DESC")
    List<Customer> findMostActiveCustomers();
    
    // Statistics queries
    @Query("SELECT SUM(c.totalSpent) FROM Customer c")
    BigDecimal getTotalRevenue();
    
    @Query("SELECT AVG(c.totalSpent) FROM Customer c")
    BigDecimal getAverageCustomerValue();
    
    @Query("SELECT COUNT(c) FROM Customer c WHERE c.joinDate >= :startDate")
    long countNewCustomersSince(@Param("startDate") LocalDateTime startDate);
}
