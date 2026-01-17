package com.contract.management.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateBlueprintRequest {
    
    @NotBlank(message = "Blueprint name is required")
    private String name;
    
    private String description;
    
    @NotEmpty(message = "At least one field is required")
    @Valid
    private List<BlueprintFieldDTO> fields;
}
