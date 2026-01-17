package com.contract.management.controller;

import com.contract.management.dto.BlueprintResponse;
import com.contract.management.dto.CreateBlueprintRequest;
import com.contract.management.service.BlueprintService;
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
@RequestMapping("/api/blueprints")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Blueprint Management", description = "APIs for managing contract blueprints")
public class BlueprintController {
    
    private final BlueprintService blueprintService;
    
    @PostMapping
    @Operation(summary = "Create a new blueprint")
    public ResponseEntity<BlueprintResponse> createBlueprint(@Valid @RequestBody CreateBlueprintRequest request) {
        BlueprintResponse response = blueprintService.createBlueprint(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
    
    @GetMapping
    @Operation(summary = "Get all blueprints")
    public ResponseEntity<List<BlueprintResponse>> getAllBlueprints() {
        List<BlueprintResponse> blueprints = blueprintService.getAllBlueprints();
        return ResponseEntity.ok(blueprints);
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get blueprint by ID")
    public ResponseEntity<BlueprintResponse> getBlueprintById(@PathVariable UUID id) {
        BlueprintResponse response = blueprintService.getBlueprintById(id);
        return ResponseEntity.ok(response);
    }
    
    @PutMapping("/{id}")
    @Operation(summary = "Update blueprint")
    public ResponseEntity<BlueprintResponse> updateBlueprint(
            @PathVariable UUID id,
            @Valid @RequestBody CreateBlueprintRequest request) {
        BlueprintResponse response = blueprintService.updateBlueprint(id, request);
        return ResponseEntity.ok(response);
    }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete blueprint")
    public ResponseEntity<Void> deleteBlueprint(@PathVariable UUID id) {
        blueprintService.deleteBlueprint(id);
        return ResponseEntity.noContent().build();
    }
}
