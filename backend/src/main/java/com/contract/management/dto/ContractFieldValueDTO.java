package com.contract.management.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ContractFieldValueDTO {
    private UUID id;
    
    @NotNull(message = "Blueprint field ID is required")
    private UUID blueprintFieldId;
    
    private String value;
    private BlueprintFieldDTO field;
}
