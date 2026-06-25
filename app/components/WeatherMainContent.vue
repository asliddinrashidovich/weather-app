<script setup lang="ts">
import { getWeatherIcon } from "../utils/getWeatherIcon";
defineProps<{
  weather: any;
}>();
</script>

<template>
  <div class="main_content">
    <div class="city_info">
      <div class="city_info_header">
        <div>
          <h1>{{ weather?.current?.temperature_2m ?? "--" }}°</h1>
          <h3>Сегодня</h3>
        </div>

        <img
          :src="getWeatherIcon(weather?.current?.weather_code)"
          alt="weather"
        />
      </div>

      <p>
        Время:
        {{ new Date().toLocaleTimeString() }}
      </p>

      <p>
        Город:
        {{ weather?.city ?? "Tashkent" }}
      </p>
    </div>

    <div class="temp_info">
      <div class="temp_info_image">
        <img src="/images/image 1.png" alt="" />
      </div>

      <div class="temp_info_content">
        <div class="temp_info_item">
          <div class="temp_info_icon">
            <img src="/images/temp.svg" alt="temp" />
          </div>

          <p class="temp_info_item_title">Температура</p>

          <p class="temp_info_item_description">
            {{ weather?.current?.temperature_2m }}° - ощущается как
            {{ weather?.current?.apparent_temperature }}°
          </p>
        </div>

        <div class="temp_info_item">
          <div class="temp_info_icon">
            <img src="/images/pressure.svg" alt="pressure" />
          </div>

          <p class="temp_info_item_title">Влажность</p>

          <p class="temp_info_item_description">
            {{ weather?.current?.relative_humidity_2m }}%
          </p>
        </div>

        <div class="temp_info_item">
          <div class="temp_info_icon">
            <img src="/images/Group.svg" alt="precipitation" />
          </div>

          <p class="temp_info_item_title">Осадки</p>

          <p class="temp_info_item_description">Без осадков</p>
        </div>

        <div class="temp_info_item">
          <div class="temp_info_icon">
            <img src="/images/wind.svg" alt="wind" />
          </div>

          <p class="temp_info_item_title">Ветер</p>

          <p class="temp_info_item_description">
            {{ weather?.current?.wind_speed_10m }}
            км/ч
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
