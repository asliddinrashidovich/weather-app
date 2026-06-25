<script setup lang="ts">
import { getWeatherIcon, getWeatherDescription } from "../utils/getWeatherIcon";
defineProps<{
  weather: any;
}>();
</script>

<template>
  <div class="week_days">
    <div
      v-for="(day, index) in weather?.daily?.time"
      :key="index"
      class="week_day"
    >
      <h4>
        {{
          new Date(day).toLocaleDateString("ru-RU", {
            weekday: "short",
          })
        }}
      </h4>

      <p class="week_day_date">
        {{
          new Date(day).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
          })
        }}
      </p>

      <img
        :src="getWeatherIcon(weather.daily.weather_code[index])"
        alt="weather"
        class="week_day_img"
      />

      <h5>+{{ weather.daily.temperature_2m_max[index] }}°</h5>

      <p class="week_day_temp">
        +{{ weather.daily.temperature_2m_min[index] }}°
      </p>

      <p class="week_day_temp">
        {{ getWeatherDescription(weather.daily.weather_code[index]) }}
      </p>
    </div>
  </div>
</template>
