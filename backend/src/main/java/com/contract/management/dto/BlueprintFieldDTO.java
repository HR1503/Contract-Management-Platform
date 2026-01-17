package com.contract.management.dto;

import com.contract.management.model.FieldType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BlueprintFieldDTO {
    private UUID id;
    
    @NotNull(message = "Field type is required")
    private FieldType fieldType;
    
    @NotBlank(message = "Label is required")
    private String label;
    
    private Integer positionX;
    private Integer positionY;
    private Integer fieldOrder;
}
