package com.contract.management.service;

import com.contract.management.dto.*;
import com.contract.management.exception.ResourceNotFoundException;
import com.contract.management.model.Blueprint;
import com.contract.management.model.BlueprintField;
import com.contract.management.repository.BlueprintRepository;
import com.contract.management.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BlueprintService {
    
    private final BlueprintRepository blueprintRepository;
    private final ContractRepository contractRepository;
    
    @Transactional
    public BlueprintResponse createBlueprint(CreateBlueprintRequest request) {
        Blueprint blueprint = new Blueprint();
        blueprint.setName(request.getName());
        blueprint.setDescription(request.getDescription());
        
        List<BlueprintField> fields = request.getFields().stream()
            .map(dto -> {
                BlueprintField field = new BlueprintField();
                field.setBlueprint(blueprint);
                field.setFieldType(dto.getFieldType());
                field.setLabel(dto.getLabel());
                field.setPositionX(dto.getPositionX());
                field.setPositionY(dto.getPositionY());
                field.setFieldOrder(dto.getFieldOrder());
                return field;
            })
            .collect(Collectors.toList());
        
        blueprint.setFields(fields);
        Blueprint saved = blueprintRepository.save(blueprint);
        
        return mapToResponse(saved);
    }
    
    public List<BlueprintResponse> getAllBlueprints() {
        return blueprintRepository.findAll().stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    public BlueprintResponse getBlueprintById(UUID id) {
        Blueprint blueprint = blueprintRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Blueprint not found with id: " + id));
        return mapToResponse(blueprint);
    }
    
    @Transactional
    public BlueprintResponse updateBlueprint(UUID id, CreateBlueprintRequest request) {
        Blueprint blueprint = blueprintRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Blueprint not found with id: " + id));
        
        blueprint.setName(request.getName());
        blueprint.setDescription(request.getDescription());
        
        blueprint.getFields().clear();
        
        List<BlueprintField> fields = request.getFields().stream()
            .map(dto -> {
                BlueprintField field = new BlueprintField();
                field.setBlueprint(blueprint);
                field.setFieldType(dto.getFieldType());
                field.setLabel(dto.getLabel());
                field.setPositionX(dto.getPositionX());
                field.setPositionY(dto.getPositionY());
                field.setFieldOrder(dto.getFieldOrder());
                return field;
            })
            .collect(Collectors.toList());
        
        blueprint.getFields().addAll(fields);
        Blueprint updated = blueprintRepository.save(blueprint);
        
        return mapToResponse(updated);
    }
    
    @Transactional
    public void deleteBlueprint(UUID id) {
        if (!blueprintRepository.existsById(id)) {
            throw new ResourceNotFoundException("Blueprint not found with id: " + id);
        }
        
        if (contractRepository.existsByBlueprintId(id)) {
            throw new IllegalStateException("Cannot delete blueprint with existing contracts");
        }
        
        blueprintRepository.deleteById(id);
    }
    
    private BlueprintResponse mapToResponse(Blueprint blueprint) {
        List<BlueprintFieldDTO> fieldDTOs = blueprint.getFields().stream()
            .map(field -> new BlueprintFieldDTO(
                field.getId(),
                field.getFieldType(),
                field.getLabel(),
                field.getPositionX(),
                field.getPositionY(),
                field.getFieldOrder()
            ))
            .collect(Collectors.toList());
        
        return new BlueprintResponse(
            blueprint.getId(),
            blueprint.getName(),
            blueprint.getDescription(),
            fieldDTOs,
            blueprint.getCreatedAt(),
            blueprint.getUpdatedAt()
        );
    }
}
