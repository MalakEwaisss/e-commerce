package com.example.aswe.demo.services;

import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileService {

    // Directory where files are stored (relative to project root)
    private final Path storageDir = Paths.get("uploads");

    public FileService() throws IOException {
        // Ensure folder exists
        if (!Files.exists(storageDir)) {
            Files.createDirectories(storageDir);
        }
    }

    public String saveFile(MultipartFile file) throws IOException {
        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path targetPath = storageDir.resolve(fileName);

        // Save to disk
        Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

        return "/uploads/" + fileName;
    }

    public Resource loadFile(String filePath) throws IOException {
        Path path = Paths.get(filePath);
        return new FileSystemResource(path.toFile());
    }
}