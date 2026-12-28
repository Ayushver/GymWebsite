package com.ironreign.gym.enquiry;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "enquiries")
public class Enquiry {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private java.util.UUID id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 25)
    private String phone;

    @Column(nullable = false, length = 30)
    private String plan;

    @Column(nullable = false, length = 20)
    private String status = "NEW";

    @Column(nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    protected Enquiry() {}

    public Enquiry(String name, String phone, String plan) {
        this.name = name;
        this.phone = phone;
        this.plan = plan;
    }

    public java.util.UUID getId() { return id; }
    public String getName() { return name; }
    public String getPhone() { return phone; }
    public String getPlan() { return plan; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
}