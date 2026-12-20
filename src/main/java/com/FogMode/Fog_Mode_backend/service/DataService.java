
package com.FogMode.Fog_Mode_backend.service;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

@Service
public class DataService {

    private final ObjectMapper mapper;

    public DataService(ObjectMapper mapper) {
        this.mapper = mapper;
    }

    private JsonNode readJson(String filename) {
        try {
            InputStream input = new ClassPathResource(
                    "data/" + filename
            ).getInputStream();

            return mapper.readTree(input);

        } catch (Exception e) {
            throw new RuntimeException(
                    "Unable to read " + filename, e
            );
        }
    }

    public JsonNode getStations() {
        return readJson("stations.json");
    }

    public List<JsonNode> searchTrains(String from, String to) {
        JsonNode trains = readJson("trains.json");
        List<JsonNode> results = new ArrayList<>();

        for (JsonNode train : trains) {
            if (train.path("from").asText().equalsIgnoreCase(from)
                    && train.path("to").asText().equalsIgnoreCase(to)) {
                results.add(train);
            }
        }

        return results;
    }

    public List<JsonNode> getTransfers(
            String station,
            String fromPlatform,
            String toPlatform) {

        JsonNode transfers = readJson("platform-transfers.json");
        List<JsonNode> results = new ArrayList<>();

        for (JsonNode transfer : transfers) {
            if (transfer.path("stationCode").asText()
                    .equalsIgnoreCase(station)
                    && transfer.path("fromPlatform").asText()
                    .equals(fromPlatform)
                    && transfer.path("toPlatform").asText()
                    .equals(toPlatform)) {

                results.add(transfer);
            }
        }

        return results;
    }
}
