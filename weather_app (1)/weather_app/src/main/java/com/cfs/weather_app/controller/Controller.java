package com.cfs.weather_app.controller;

import com.cfs.weather_app.dto.*;
import com.cfs.weather_app.services.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/weather")
public class Controller {

    @Autowired
    private WeatherService service;

    @GetMapping("/{city}")
    public String getWeatherData(@PathVariable String city){

        return service.test();
    }

    @GetMapping("/my/{city}")
    public WeatherResponse getWeather(@PathVariable String city){

        return service.getData(city);
    }

    @GetMapping("/forecast")
    public ForCast getForecast(@RequestParam String city, @RequestParam int days){

        return service.getForCast(city, days);
    }



}

