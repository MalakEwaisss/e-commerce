package com.example.aswe.demo.Controllers;

import com.example.aswe.demo.models.Product;
import com.example.aswe.demo.Repository.ProductRepository;
import com.example.aswe.demo.services.FileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;

import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;   // ✅ fixed import
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;


@Controller
@RequestMapping("/admin")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private FileService fileService;

    // Serve the products HTML page
    @GetMapping("/products")
    public String productsPage(Model model) {
        // Add any initial data to the model if needed
        model.addAttribute("pageTitle", "Products Management");
        return "products"; // loads products.html
    }

    // Serve the home page
    @GetMapping("/")
    public String homePage(Model model) {
        List<Product> products = productRepository.findAll();
        model.addAttribute("products", products);
        return "index"; // loads index.html
    }

    // Serve the product details page
    @GetMapping("/product-details")
    public String productDetailsPage() {
        return "product-details"; // loads product-details.html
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
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @PostMapping(value = "/api/products", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Product> createProduct(
            @RequestParam("name") String name,
            @RequestParam("sku") String sku,
            @RequestParam("category") String category,
            @RequestParam("price") BigDecimal price,
            @RequestParam("stock") Integer stock,
            @RequestParam("status") String status,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "image", required = false) MultipartFile image) throws IOException {

        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            imageUrl = fileService.saveFile(image); // store and get public path
        }

        Product product = new Product();
        product.setName(name);
        product.setSku(sku);
        product.setCategory(category);
        product.setPrice(price);
        product.setStock(stock);
        product.setStatus(status);
        product.setDescription(description);
        product.setImageUrl(imageUrl);

        Product saved = productRepository.save(product);
        return ResponseEntity.ok(saved);
    }

    @PutMapping(value = "/api/products/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestParam(value = "name", required = false) String name,
            @RequestParam(value = "sku", required = false) String sku,
            @RequestParam(value = "category", required = false) String category,
            @RequestParam(value = "price", required = false) BigDecimal price,
            @RequestParam(value = "stock", required = false) Integer stock,
            @RequestParam(value = "status", required = false) String status,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        Optional<Product> opt = productRepository.findById(id);
        if (opt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        try {
            Product product = opt.get();

            // Update only provided fields (null means "no change")
            if (name != null) product.setName(name);
            if (sku != null) product.setSku(sku);
            if (category != null) product.setCategory(category);
            if (price != null) product.setPrice(price);
            if (stock != null) product.setStock(stock);
            if (status != null) product.setStatus(status);
            if (description != null) product.setDescription(description);

            // If a new image file was uploaded, save it and update imageUrl
            if (image != null && !image.isEmpty()) {
                String imageUrl = fileService.saveFile(image); // should return a relative/public URL, e.g. "/uploads/xxx.png"
                product.setImageUrl(imageUrl);
            }

            Product updated = productRepository.save(product);
            return ResponseEntity.ok(updated);

        } catch (IOException ioe) {
            ioe.printStackTrace();
            return ResponseEntity.badRequest().build();
        } catch (Exception ex) {
            ex.printStackTrace();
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

        // Get new arrivals (latest 4 products)
    @GetMapping("/api/products/new-arrivals")
    @ResponseBody
    public List<Product> getNewArrivals() {
        return productRepository.findTop4ByOrderByCreatedAtDesc();
    }

    // Get top selling (stub: latest 4 products, replace with real logic if you have sales data)
    @GetMapping("/api/products/top-selling")
    @ResponseBody
    public List<Product> getTopSelling() {
        return productRepository.findTop4ByOrderByCreatedAtDesc();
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
