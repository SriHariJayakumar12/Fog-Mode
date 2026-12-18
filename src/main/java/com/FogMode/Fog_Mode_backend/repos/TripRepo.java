package com.FogMode.Fog_Mode_backend.repos;

import com.FogMode.Fog_Mode_backend.entities.Trips;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;
import software.amazon.awssdk.enhanced.dynamodb.DynamoDbEnhancedClient;
import software.amazon.awssdk.enhanced.dynamodb.DynamoDbTable;
import software.amazon.awssdk.enhanced.dynamodb.Key;
import software.amazon.awssdk.enhanced.dynamodb.TableSchema;

import java.util.List;

@Repository
public class TripRepo {

    private final DynamoDbTable<Trips> table;

    public TripRepo(DynamoDbEnhancedClient client,
                          @Value("${dynamo.table.trips}") String tableName) {
        this.table = client.table(tableName, TableSchema.fromBean(Trips.class));
    }

    public void save(Trips trip) {
        table.putItem(trip);
    }

    public Trips findById(String tripId) {
        return table.getItem(Key.builder().partitionValue(tripId).build());
    }

    public List<Trips> findAll() {
        return table.scan().items().stream().toList();
    }
}