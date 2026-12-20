package com.FogMode.Fog_Mode_backend.dtos;

import lombok.Data;
import java.time.Instant;

@Data
public class TripCreateRequest {
    private String userName;
    private String userPhone;

    private String fromStation;
    private String toStation;
    private String trainName;
    private Instant scheduledDeparture;
    private Instant scheduledArrival;
    private int durationMinutes;

    private String connectionStation;
    private String connectionTrainName;
    private String connectionToStation;
    private Instant connectionDeparture;
    private String fromPlatform;
    private String toPlatform;
    private int walkMinMinutes;
    private int walkMaxMinutes;
}