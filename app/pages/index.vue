<script setup lang="ts">
import { ref, onMounted } from "vue";
import WeatherSkeleton from "~/components/WeatherSkeleton.vue";
import { getWeatherIcon } from "../utils/getWeatherIcon";

const city = ref("Tashkent");
const weather = ref<any>(null);
const loading = ref(false);
const isDark = ref(false);

const toggleTheme = () => {
  isDark.value = !isDark.value;

  document.body.classList.toggle("dark", isDark.value);

  localStorage.setItem("theme", isDark.value ? "dark" : "light");
};

onMounted(() => {
  const theme = localStorage.getItem("theme") === "dark";

  isDark.value = theme;

  document.body.classList.toggle("dark", theme);
});
const getWeather = async (cityName: string) => {
  loading.value = true;

  try {
    const geo: any = await $fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`,
    );

    if (!geo?.results?.length) {
      alert("City not found");
      return;
    }

    const location = geo.results[0];

    city.value = location.name;

    const data: any = await $fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`,
    );

    weather.value = {
      ...data,
      city: location.name,
      country: location.country,
    };
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const searchCity = async (e: KeyboardEvent | MouseEvent) => {
  if (e instanceof KeyboardEvent && e.key !== "Enter") return;

  await getWeather(city.value);
};

onMounted(() => {
  getWeather("Tashkent");
});
</script>
<template>
  <div class="container" :class="{ dark: isDark }">
    <header class="header">
      <a href="/" class="logo">
        <img src="/images/Header logo.svg" alt="" />
        <span>vue weather</span>
      </a>
      <div class="header_right">
        <button @click="toggleTheme">
          <img :src="isDark ? '/images/sun.svg' : '/images/Group.png'" alt="" />
        </button>
        <input
          v-model="city"
          @keyup="searchCity"
          type="text"
          placeholder="Выбрать город"
        />
      </div>
    </header>

    <WeatherSkeleton v-if="loading" />

    <div v-else>
      <WeatherMainContent :weather="weather" />
      <WeeklyForecast :weather="weather" />
    </div>
  </div>
</template>

<style lang="scss">
* {
  margin: 0;
  padding: 0;
}
body {
  font-family: "Montserrat", sans-serif;
}
:root {
  --bg: white;
  --card-bg: white;
  --text: #000;
}

.dark {
  --bg: #0d1117;
  --card-bg: #1f2937;
  --text: white;
}
.container {
  max-width: 1200px;
  margin: auto;
  padding: 0 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 20px;
  font-weight: 700;
  font-size: 25px;
  line-height: 100%;
  text-decoration: none;
  text-transform: uppercase;
  color: #4793ff;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0 30px;

  &_right {
    display: flex;
    align-items: center;
    gap: 20px;

    button {
      border: none;
      background: transparent;
      cursor: pointer;
    }

    input {
      padding: 9px 20px;
      border-radius: 10px;
      border: none;
      background-color: #4793ff33;
      outline: none;
      color: #000;
      font-size: 16px;
      font-weight: 500;
      line-height: 100%;
    }
  }
}

.city_info,
.temp_info_content,
.week_day,
.week_days {
  transition: all 0.3s ease;
}

.main_content {
  display: flex;
  width: 100%;
  gap: 50px;
  margin-bottom: 50px;

  .city_info {
    padding: 20px;
    min-width: 400px;
    border-radius: 20px;
    box-shadow: 2px 5px 25px -3px #b4b4b440;

    &_header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 31px;

      h1 {
        margin: 0 0 14px;
        font-size: 96px;
        font-weight: 500;
        line-height: 100%;
        color: #4793ff;
      }

      h3 {
        margin: 0;
        font-size: 40px;
        font-weight: 400;
        line-height: 100%;
        color: #000;
      }

      img {
        width: 119px;
      }
    }

    p {
      margin: 0 0 14px;
      color: #939cb0;
      font-size: 25px;
      font-weight: 400;
      line-height: 100%;
    }
  }
}

.temp_info {
  width: 100%;
  position: relative;

  &_content {
    padding: 42px 32px;
    border-radius: 20px;
    box-shadow: 2px 5px 25px -3px #b4b4b440;
  }

  &_image {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 10;
  }

  &_item {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 24px;

    &_title {
      font-size: 14px;
      font-weight: 400;
      color: #939cb0;
      width: 100px;
      z-index: 20;
    }

    &_description {
      font-size: 14px;
      font-weight: 400;
      color: #000;
      z-index: 20;
    }
  }

  &_icon {
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    box-shadow: 1px 4px 10px -1px #4793ff33;
  }
}

.week_days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 20px;
  margin-bottom: 50px;

  padding: 20px;
  border-radius: 0 0 20px 20px;
  box-shadow: 2px 5px 25px -3px #b4b4b440;
}

.week_day {
  padding: 11px;
  border-radius: 10px;
  background: #4793ff33;

  h4 {
    margin: 0 0 7px;
    font-size: 18px;
    font-weight: 500;
    color: #000;
  }

  h5 {
    margin: 0;
    font-size: 18px;
    font-weight: 500;
    color: #000;
  }

  img {
    width: 40px;
    margin-bottom: 13px;
  }

  &_date {
    margin: 0 0 12px;
    color: #939cb0;
    font-size: 14px;
  }

  &_temp {
    margin: 0 0 6px;
    color: #939cb0;
    font-size: 13px;
  }
}
.dark {
  background: #0d1117;
  min-height: 100vh;
  color: white;

  .city_info,
  .temp_info_content,
  .week_days {
    background: #1f2937;
    box-shadow: none;
  }

  .week_day {
    background: #2d4059;
  }

  .city_info_header h3,
  .temp_info_item_description,
  .week_day h4,
  .week_day h5 {
    color: white;
    z-index: 20;
  }

  .header_right img {
    width: 30px;
  }
  .header_right input {
    background: #2d4059;
    color: white;

    &::placeholder {
      color: #cbd5e1;
    }
  }

  .week_day_date,
  .week_day_temp,
  .temp_info_item_title,
  .city_info p {
    color: #cbd5e1;
    z-index: 20;
  }
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}

@media (max-width: 1024px) {
  .main_content {
    flex-direction: column;
  }

  .temp_info_image {
    opacity: 0.2;
  }

  .week_days {
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .main_content {
    flex-direction: column;
    gap: 20px;
  }
  .header {
    flex-direction: column;
    align-items: stretch;

    &_right {
      width: 100%;

      input {
        width: 100%;
      }
    }
  }

  .city_info {
    &_header {
      h1 {
        font-size: 72px;
      }

      h3 {
        font-size: 32px;
      }

      img {
        width: 90px;
      }
    }

    p {
      font-size: 20px;
    }
  }

  .temp_info {
    &_content {
      padding: 25px 20px;
    }

    &_image {
      display: none;
    }

    &_item {
      gap: 12px;

      &_title,
      &_description {
        font-size: 13px;
      }
    }
  }

  .week_days {
    grid-template-columns: repeat(3, 1fr) !important;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 12px;
  }

  .logo {
    font-size: 18px;
    gap: 10px;

    img {
      width: 35px;
    }
  }

  .header {
    padding: 15px 0 20px;

    &_right {
      gap: 10px;

      input {
        font-size: 14px;
        padding: 10px 14px;
      }
    }
  }

  .city_info {
    padding: 15px;
    min-width: 200px !important;
    &_header {
      h1 {
        font-size: 56px;
      }

      h3 {
        font-size: 24px;
      }
    }

    p {
      font-size: 16px;
    }
  }

  .temp_info {
    &_item {
      flex-wrap: wrap;
      align-items: flex-start;
    }
  }

  .week_days {
    grid-template-columns: repeat(2, 1fr) !important;
  }

  .week_day {
    img {
      width: 32px;
    }

    h4,
    h5 {
      font-size: 16px;
    }
  }
}
</style>
