package com.bookmyshow.dto;

public class TheatreDto {
    private Long id;
    private String name;
    private String address;
    private Integer totalSeats;

    public TheatreDto() {}

    public TheatreDto(Long id, String name, String address, Integer totalSeats) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.totalSeats = totalSeats;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public Integer getTotalSeats() { return totalSeats; }
    public void setTotalSeats(Integer totalSeats) { this.totalSeats = totalSeats; }
}
