package com.contract.management.controller;

import com.contract.management.dto.*;
import com.contract.management.model.ContractStatus;
import com.contract.management.service.ContractService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Contract Management", description = "APIs for managing contracts")
public class ContractController {
    
    private final ContractService contractService;
    
    @PostMapping
    @Operation(summary = "Create a new contract from blueprint")
    public ResponseEntity<ContractResponse> createContract(@Valid @RequestBody CreateContractRequest request) {
        ContractResponse response = contractService.createContract(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
    
    @GetMapping
    @Operation(summary = "Get all contracts with optional filtering")
    public ResponseEntity<List<ContractResponse>> getAllContracts(
            @RequestParam(required = false) ContractStatus status,
            @RequestParam(required = false) UUID blueprintId) {
        List<ContractResponse> contracts = contractService.getAllContracts(status, blueprintId);
        return ResponseEntity.ok(contracts);
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get contract by ID")
    public ResponseEntity<ContractResponse> getContractById(@PathVariable UUID id) {
        ContractResponse response = contractService.getContractById(id);
        return ResponseEntity.ok(response);
    }
    
    @PutMapping("/{id}/status")
    @Operation(summary = "Update contract status")
    public ResponseEntity<ContractResponse> updateContractStatus(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateStatusRequest request) {
        ContractResponse response = contractService.updateContractStatus(id, request);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/dashboard")
    @Operation(summary = "Get dashboard statistics")
    public ResponseEntity<DashboardStats> getDashboardStats() {
        DashboardStats stats = contractService.getDashboardStats();
        return ResponseEntity.ok(stats);
    }
}
