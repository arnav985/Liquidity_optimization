package com.liquidex.controller;

import com.liquidex.dto.OptimizationRequestDto;
import com.liquidex.dto.OptimizationResultDto;
import com.liquidex.dto.ScenarioDto;
import com.liquidex.model.ConstraintDocument;
import com.liquidex.optimization.OptimizationService;
import com.liquidex.service.ConstraintService;
import com.liquidex.service.DecisionHistoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/optimize")
public class OptimizationController {

    private final OptimizationService optimizationService;
    private final ConstraintService constraintService;
    private final DecisionHistoryService decisionHistoryService;

    public OptimizationController(OptimizationService optimizationService, ConstraintService constraintService, DecisionHistoryService decisionHistoryService) {
        this.optimizationService = optimizationService;
        this.constraintService = constraintService;
        this.decisionHistoryService = decisionHistoryService;
    }

    @PostMapping
    public ResponseEntity<OptimizationResultDto> optimize(@RequestBody(required = false) OptimizationRequestDto request) {
        ScenarioDto scenario = (request != null && request.getScenario() != null)
                ? request.getScenario()
                : new ScenarioDto();

        List<ConstraintDocument> constraints = constraintService.getAllConstraintDocuments();
        OptimizationResultDto result = optimizationService.runOptimization(constraints, scenario);

        // Record execution in decision history
        decisionHistoryService.recordDecision(result);

        return ResponseEntity.ok(result);
    }
}
