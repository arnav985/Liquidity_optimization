package com.liquidex.controller;

import com.liquidex.dto.BranchLiquidityDto;
import com.liquidex.dto.ForecastDto;
import com.liquidex.dto.LiquiditySummaryDto;
import com.liquidex.service.ForecastService;
import com.liquidex.service.LiquidityService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class LiquidityController {

    private final LiquidityService liquidityService;
    private final ForecastService forecastService;

    public LiquidityController(LiquidityService liquidityService, ForecastService forecastService) {
        this.liquidityService = liquidityService;
        this.forecastService = forecastService;
    }

    @GetMapping("/summary")
    public ResponseEntity<LiquiditySummaryDto> getSummary() {
        return ResponseEntity.ok(liquidityService.getSummary());
    }

    @GetMapping("/branches")
    public ResponseEntity<Map<String, Object>> getBranches() {
        List<BranchLiquidityDto> branches = liquidityService.getBranches();
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("branches", branches);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/forecast")
    public ResponseEntity<Map<String, Object>> getForecast() {
        List<ForecastDto> forecast = forecastService.getForecast();
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("forecast", forecast);
        return ResponseEntity.ok(response);
    }
}
