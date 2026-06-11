package com.cfs.weather_app.dto;

public class WeatherResponse{
    private String city;//name
    private String region; //state
    private String country;

    private String condition;
    private Double temperatore;

    public WeatherResponse() {
    }

    public WeatherResponse(String city, String region, String country, String condition, Double temperatore) {
        this.city = city;
        this.region = region;
        this.country = country;
        this.condition = condition;
        this.temperatore = temperatore;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getCondition() {
        return condition;
    }

    public void setCondition(String condition) {
        this.condition = condition;
    }

    public Double getTemperatore() {
        return temperatore;
    }

    public void setTemperatore(Double temperatore) {
        this.temperatore = temperatore;
    }
}
