package com.example.aswe.demo.Repository;


import com.example.aswe.demo.models.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    // Find products by category
    List<Product> findByCategory(String category);
    
    // Find products by status
    List<Product> findByStatus(String status);
    
    // Find products by name containing (case insensitive)
    List<Product> findByNameContainingIgnoreCase(String name);
    
    // Find product by SKU
    Optional<Product> findBySku(String sku);
    
    // Find products with low stock
    @Query("SELECT p FROM Product p WHERE p.stock <= :threshold")
    List<Product> findLowStockProducts(@Param("threshold") Integer threshold);
    
    // Find products by category and status
    List<Product> findByCategoryAndStatus(String category, String status);
    
    // Count products by status
    long countByStatus(String status);
    
    // Find top 4 products ordered by creation date (for new arrivals/top selling)
    List<Product> findTop4ByOrderByCreatedAtDesc();
}
