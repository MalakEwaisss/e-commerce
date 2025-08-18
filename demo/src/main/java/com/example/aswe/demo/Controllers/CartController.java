package com.example.aswe.demo.Controllers;

import com.example.aswe.demo.models.CartItem;
import com.example.aswe.demo.models.Customer;
import com.example.aswe.demo.models.Product;
import com.example.aswe.demo.Repository.CartItemRepository;
import com.example.aswe.demo.Repository.CustomerRepository;
import com.example.aswe.demo.Repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    @Autowired
    private CartItemRepository cartItemRepository;
    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private CustomerRepository customerRepository;

    // Add item to cart
    @PostMapping
    public ResponseEntity<?> addToCart(@RequestBody CartItemRequest request, Principal principal) {
        // For demo, get first customer (replace with real user logic)
        Customer customer = customerRepository.findAll().stream().findFirst().orElse(null);
        if (customer == null) return ResponseEntity.badRequest().body("No customer found");

        Optional<Product> productOpt = productRepository.findById(Long.parseLong(request.getProductId()));
        if (productOpt.isEmpty()) return ResponseEntity.badRequest().body("Product not found");

        CartItem cartItem = new CartItem();
        cartItem.setProduct(productOpt.get());
        cartItem.setCustomer(customer);
        cartItem.setQuantity(request.getQuantity());
        cartItem.setSize(request.getSize());
        cartItem.setColor(request.getColor());
        cartItemRepository.save(cartItem);
        return ResponseEntity.ok(cartItem);
    }

    // Get cart items for customer
    @GetMapping
    public ResponseEntity<List<CartItem>> getCart(Principal principal) {
        Customer customer = customerRepository.findAll().stream().findFirst().orElse(null);
        if (customer == null) return ResponseEntity.badRequest().build();
        List<CartItem> items = cartItemRepository.findByCustomer(customer);
        return ResponseEntity.ok(items);
    }

    // DTO for request
    public static class CartItemRequest {
        private String productId;
        private Integer quantity;
        private String size;
        private String color;
        // Getters and setters
        public String getProductId() { return productId; }
        public void setProductId(String productId) { this.productId = productId; }
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
        public String getSize() { return size; }
        public void setSize(String size) { this.size = size; }
        public String getColor() { return color; }
        public void setColor(String color) { this.color = color; }
    }
}
