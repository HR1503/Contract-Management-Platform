package com.contract.management.dto;

import com.contract.management.model.ContractStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ContractResponse {
    private UUID id;
    private String name;
    private UUID blueprintId;
    private String blueprintName;
    private ContractStatus status;
    private List<ContractFieldValueDTO> fieldValues;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
