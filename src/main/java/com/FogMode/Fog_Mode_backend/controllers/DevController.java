package com.FogMode.Fog_Mode_backend.controllers;
import com.FogMode.Fog_Mode_backend.repos.TripRepo;
import com.FogMode.Fog_Mode_backend.entities.Trips;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/dev/trips")
public class DevController {

    private final TripRepo repo;

    public DevController(TripRepo repo) {
        this.repo = repo;
    }

    @PostMapping
    public Trips create() {
        Trips t = new Trips();
        t.setTripId(UUID.randomUUID().toString());
        t.setUserPhone("9999999999");
        t.setUserName("Test User");
        t.setFromStation("Chennai");
        t.setToStation("Coimbatore");
        t.setTrainName("Test Express");
        t.setStartedAt(Instant.now());
        t.setDurationMinutes(5);
        t.setScheduledArrival(Instant.now().plusSeconds(300));
        t.setStatus("RUNNING");
        t.setRiskState("SAFE");
        repo.save(t);
        return t;
    }

    @GetMapping("/{id}")
    public Trips get(@PathVariable String id) {
        return repo.findById(id);
    }

    @GetMapping
    public List<Trips> all() {
        return repo.findAll();
    }
}