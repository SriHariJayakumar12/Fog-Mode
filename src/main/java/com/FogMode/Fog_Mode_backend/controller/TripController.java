package com.FogMode.Fog_Mode_backend.controller;

import com.FogMode.Fog_Mode_backend.dtos.TripCreateRequest;
import com.FogMode.Fog_Mode_backend.entities.Trips;
import com.FogMode.Fog_Mode_backend.repos.TripRepo;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin(origins = "*")
public class TripController {

    private final TripRepo tripRepo;

    public TripController(TripRepo tripRepo) {
        this.tripRepo = tripRepo;
    }



    @PostMapping("/{id}/start")
    public Trips startTrip(@PathVariable String id) {

        Trips trip = tripRepo.findById(id);

        if (trip == null) {
            throw new RuntimeException("Trip not found");
        }

        trip.setStatus("RUNNING");
        trip.setStartedAt(Instant.now());
        trip.setLastUpdateAt(Instant.now());

        tripRepo.save(trip);

        return trip;
    }

    @GetMapping("/{id}")
    public Trips getTrip(@PathVariable String id) {

        Trips trip = tripRepo.findById(id);

        if (trip == null) {
            throw new RuntimeException("Trip not found");
        }

        return trip;
    }

    @PostMapping("/{id}/delay")
    public Trips reportDelay(
            @PathVariable String id,
            @RequestParam int minutes) {

        Trips trip = tripRepo.findById(id);

        if (trip == null) {
            throw new RuntimeException("Trip not found");
        }

        trip.setTotalDelayMinutes(
                trip.getTotalDelayMinutes() + minutes
        );

        trip.setLastUpdateAt(Instant.now());

        tripRepo.save(trip);

        return trip;
    }

    @PostMapping
    public Trips createTrip(@RequestBody TripCreateRequest request) {

        Trips trip = new Trips();

        trip.setTripId(UUID.randomUUID().toString());

        trip.setUserName(request.getUserName());
        trip.setUserPhone(request.getUserPhone());

        trip.setFromStation(request.getFromStation());
        trip.setToStation(request.getToStation());
        trip.setTrainName(request.getTrainName());
        trip.setScheduledDeparture(request.getScheduledDeparture());
        trip.setScheduledArrival(request.getScheduledArrival());
        trip.setDurationMinutes(request.getDurationMinutes());

        trip.setConnectionStation(request.getConnectionStation());
        trip.setConnectionTrainName(request.getConnectionTrainName());
        trip.setConnectionToStation(request.getConnectionToStation());
        trip.setConnectionDeparture(request.getConnectionDeparture());
        trip.setFromPlatform(request.getFromPlatform());
        trip.setToPlatform(request.getToPlatform());
        trip.setWalkMinMinutes(request.getWalkMinMinutes());
        trip.setWalkMaxMinutes(request.getWalkMaxMinutes());

        trip.setTotalDelayMinutes(0);
        trip.setLastUpdateAt(Instant.now());
        trip.setSpareMinutes(
                (int) Duration.between(
                        request.getScheduledArrival(),
                        request.getConnectionDeparture()
                ).toMinutes()
        );

        trip.setRiskState("ON_TIME");
        trip.setStatus("CREATED");

        tripRepo.save(trip);

        return trip;
    }
}