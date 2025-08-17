package com.example.aswe.demo.Controllers;

import com.example.aswe.demo.models.Product;
import com.example.aswe.demo.Repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;   // ✅ fixed import
import java.util.List;
import java.util.Optional;


@Controller
@RequestMapping("/admin")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    // Serve the products HTML page
    @GetMapping("/products")
    public String productsPage(Model model) {
        // Add any initial data to the model if needed
        model.addAttribute("pageTitle", "Products Management");
        return "products"; // loads products.html
    }

    // REST API endpoints for AJAX calls from the frontend

    @GetMapping("/api/products")
    @ResponseBody
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @GetMapping("/api/products/{id}")
    @ResponseBody
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        Optional<Product> product = productRepository.findById(id);
        if (product.isPresent()) {
            return ResponseEntity.ok(product.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/api/products")
    @ResponseBody
    public ResponseEntity<Product> createProduct(@Valid @RequestBody Product product) {
        try {
            Product savedProduct = productRepository.save(product);
            return ResponseEntity.ok(savedProduct);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/api/products/{id}")
    @ResponseBody
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @Valid @RequestBody Product product) {
        if (!productRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        
        product.setId(id);
        try {
            Product updatedProduct = productRepository.save(product);
            return ResponseEntity.ok(updatedProduct);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/api/products/{id}")
    @ResponseBody
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        if (!productRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        
        try {
            productRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Search products by name
    @GetMapping("/api/products/search")
    @ResponseBody
    public List<Product> searchProducts(@RequestParam String query) {
        return productRepository.findByNameContainingIgnoreCase(query);
    }

    // Filter products by category
    @GetMapping("/api/products/category/{category}")
    @ResponseBody
    public List<Product> getProductsByCategory(@PathVariable String category) {
        return productRepository.findByCategory(category);
    }

    // Filter products by status
    @GetMapping("/api/products/status/{status}")
    @ResponseBody
    public List<Product> getProductsByStatus(@PathVariable String status) {
        return productRepository.findByStatus(status);
    }

    // Get product statistics for dashboard
    @GetMapping("/api/products/stats")
    @ResponseBody
    public ResponseEntity<?> getProductStats() {
        try {
            long totalProducts = productRepository.count();
            long activeProducts = productRepository.findByStatus("Active").size();
            long inactiveProducts = productRepository.findByStatus("Inactive").size();
            long outOfStock = productRepository.findByStatus("Out of Stock").size();

            return ResponseEntity.ok(new ProductStats(totalProducts, activeProducts, inactiveProducts, outOfStock));
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Inner class for product statistics
    public static class ProductStats {
        private long totalProducts;
        private long activeProducts;
        private long inactiveProducts;
        private long outOfStock;

        public ProductStats(long totalProducts, long activeProducts, long inactiveProducts, long outOfStock) {
            this.totalProducts = totalProducts;
            this.activeProducts = activeProducts;
            this.inactiveProducts = inactiveProducts;
            this.outOfStock = outOfStock;
        }

        // Getters
        public long getTotalProducts() { return totalProducts; }
        public long getActiveProducts() { return activeProducts; }
        public long getInactiveProducts() { return inactiveProducts; }
        public long getOutOfStock() { return outOfStock; }
    }
}
