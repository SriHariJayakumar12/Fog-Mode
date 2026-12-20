package com.FogMode.Fog_Mode_backend.controller;

import com.FogMode.Fog_Mode_backend.service.DataService;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class DataController {

    private final DataService dataService;

    public DataController(DataService dataService) {
        this.dataService = dataService;
    }

    @GetMapping("/stations")
    public JsonNode stations() {
        return dataService.getStations();
    }

    @GetMapping("/trains")
    public List<JsonNode> trains(
            @RequestParam String from,
            @RequestParam String to) {
        return dataService.searchTrains(from, to);
    }

    @GetMapping("/transfers")
    public List<JsonNode> transfers(
            @RequestParam String station,
            @RequestParam String fromPlatform,
            @RequestParam String toPlatform) {
        return dataService.getTransfers(station, fromPlatform, toPlatform);
    }
}