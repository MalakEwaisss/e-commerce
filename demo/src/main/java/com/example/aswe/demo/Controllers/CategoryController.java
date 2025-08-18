package com.example.aswe.demo.Controllers;

import com.example.aswe.demo.models.Category;
import com.example.aswe.demo.Repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@Controller
@RequestMapping("/admin")
public class CategoryController {
    @Autowired
    private CategoryRepository categoryRepository;

    @GetMapping("/categories")
    public String categoriesPage(Model model) {
        model.addAttribute("pageTitle", "Categories Management");
        return "categories";
    }

    @GetMapping("/api/categories")
    @ResponseBody
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    @PostMapping("/api/categories")
    @ResponseBody
    public ResponseEntity<Category> createCategory(@RequestBody Category category) {
        Category saved = categoryRepository.save(category);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/api/categories/{id}")
    @ResponseBody
    public ResponseEntity<Category> getCategoryById(@PathVariable Long id) {
        Optional<Category> category = categoryRepository.findById(id);
        return category.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/api/categories/{id}")
    @ResponseBody
    public ResponseEntity<Category> updateCategory(@PathVariable Long id, @RequestBody Category updatedCategory) {
        Optional<Category> opt = categoryRepository.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        Category category = opt.get();
        category.setName(updatedCategory.getName());
        category.setDescription(updatedCategory.getDescription());
        category.setStatus(updatedCategory.getStatus());
        Category saved = categoryRepository.save(category);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/api/categories/{id}")
    @ResponseBody
    public ResponseEntity<?> deleteCategory(@PathVariable Long id) {
        if (!categoryRepository.existsById(id)) return ResponseEntity.notFound().build();
        categoryRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
