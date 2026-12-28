package com.ironreign.gym.enquiry;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {
    private final EnquiryRepository repository;

    public EnquiryController(EnquiryRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<Enquiry> create(@Valid @RequestBody EnquiryRequest request) {
        Enquiry saved = repository.save(new Enquiry(request.name().trim(), request.phone().trim(), request.plan()));
        return ResponseEntity.created(URI.create("/api/enquiries/" + saved.getId())).body(saved);
    }

    @GetMapping
    public List<Enquiry> list() {
        return repository.findAll();
    }
}