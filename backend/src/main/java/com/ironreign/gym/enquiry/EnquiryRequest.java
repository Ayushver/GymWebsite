package com.ironreign.gym.enquiry;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record EnquiryRequest(
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Pattern(regexp = "^[+]?[0-9\\s-]{8,20}$", message = "Enter a valid phone number") String phone,
        @NotBlank @Pattern(regexp = "^(Iron|Forge|Reign)$", message = "Choose a valid membership plan") String plan
) {}