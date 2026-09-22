package com.liquidex.service;

import com.liquidex.dto.BranchLiquidityDto;
import com.liquidex.dto.LiquiditySummaryDto;
import com.liquidex.dto.OptimizationResultDto;
import com.liquidex.dto.ScenarioDto;
import com.liquidex.model.ConstraintDocument;
import com.liquidex.optimization.OptimizationService;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class LiquidityService {

    private final ConstraintService constraintService;
    private final OptimizationService optimizationService;

    public LiquidityService(ConstraintService constraintService, OptimizationService optimizationService) {
        this.constraintService = constraintService;
        this.optimizationService = optimizationService;
    }

    public LiquiditySummaryDto getSummary() {
        List<ConstraintDocument> constraints = constraintService.getAllConstraintDocuments();
        OptimizationResultDto opt = optimizationService.runOptimization(constraints, new ScenarioDto());

        Double totalCash = opt.getSampleValues().getOrDefault("totalLiquidity", 9500.0);
        Double totalMinimumLiquidity = 6350.0;
        Double projectedSurplus = totalCash - totalMinimumLiquidity;
        int activeConstraints = opt.getEvaluatedConstraints().size();
        int breaches = (int) opt.getEvaluatedConstraints().stream()
                .filter(c -> "BREACH".equals(c.getStatus()))
                .count();

        return new LiquiditySummaryDto(
                totalCash,
                totalMinimumLiquidity,
                projectedSurplus,
                activeConstraints,
                breaches,
                3
        );
    }

    public List<BranchLiquidityDto> getBranches() {
        return Arrays.asList(
                new BranchLiquidityDto("Mumbai", 4120.0, 1800.0),
                new BranchLiquidityDto("Delhi", 1150.0, 1400.0),
                new BranchLiquidityDto("Pune", 1240.0, 900.0),
                new BranchLiquidityDto("Bengaluru", 1980.0, 1200.0),
                new BranchLiquidityDto("Chennai", 1010.0, 1050.0)
        );
    }
}
