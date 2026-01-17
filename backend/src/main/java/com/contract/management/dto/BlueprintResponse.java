package com.contract.management.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BlueprintResponse {
    private UUID id;
    private String name;
    private String description;
    private List<BlueprintFieldDTO> fields;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
