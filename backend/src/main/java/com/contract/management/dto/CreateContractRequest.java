package com.contract.management.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateContractRequest {
    
    @NotBlank(message = "Contract name is required")
    private String name;
    
    @NotNull(message = "Blueprint ID is required")
    private UUID blueprintId;
    
    @Valid
    private List<ContractFieldValueDTO> fieldValues;
}
