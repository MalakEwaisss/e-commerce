package com.example.aswe.demo.Repository;

import com.example.aswe.demo.models.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    List<Order> findByStatus(String status);
    
    List<Order> findByCustomerNameContainingIgnoreCase(String customerName);
    
    List<Order> findByCustomerEmailContainingIgnoreCase(String email);
    
    List<Order> findByOrderNumberContainingIgnoreCase(String orderNumber);
    
    List<Order> findByOrderDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT COUNT(o) FROM Order o WHERE o.status = ?1")
    Long countByStatus(String status);
    
    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.orderDate >= ?1")
    BigDecimal getTotalRevenueFromDate(LocalDateTime fromDate);
    
    @Query("SELECT SUM(o.itemCount) FROM Order o")
    Long getTotalItemsSold();
    
    List<Order> findTop10ByOrderByOrderDateDesc();
}
