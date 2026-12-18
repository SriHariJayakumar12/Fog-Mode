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
        Instant now = Instant.now();

        Trips t = new Trips();
        t.setTripId(UUID.randomUUID().toString());
        t.setUserPhone("9999999999");
        t.setUserName("Test User");

        // journey 1
        t.setFromStation("Chennai");
        t.setToStation("Coimbatore");
        t.setTrainName("Test Express");
        t.setScheduledDeparture(now);
        t.setStartedAt(now);
        t.setDurationMinutes(5);
        t.setScheduledArrival(now.plusSeconds(5 * 60));

        // connection
        t.setConnectionStation("Coimbatore");
        t.setConnectionTrainName("Kerala Express");
        t.setConnectionToStation("Kerala");
        t.setConnectionDeparture(now.plusSeconds(14 * 60));
        t.setFromPlatform("1");
        t.setToPlatform("4");
        t.setWalkMinMinutes(6);
        t.setWalkMaxMinutes(12);

        // delay and state
        t.setTotalDelayMinutes(0);
        t.setLastUpdateAt(now);
        t.setSpareMinutes(9);       // 14 - 5 - 0 delay
        t.setRiskState("WATCH");    // 9 is between the walk range 6 and 12
        t.setStatus("RUNNING");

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