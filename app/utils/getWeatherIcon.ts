export const getWeatherIcon = (code: number) => {
  if (code === 0) return "/images/sun.svg";
  if ([1, 2].includes(code)) return "/images/cloudy.png";
  if (code === 3) return "/images/mainly_cloudy.svg";
  if ([45, 48].includes(code)) return "/images/fog.png";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    return "/images/rain.svg";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "/images/snowflake.npg";
  if ([95, 96, 99].includes(code)) return "/images/storm.png";
  return "/images/strong_cloudy.svg";
};

export const getWeatherDescription = (code: number) => {
  if (code === 0) return "Ясно";
  if ([1, 2].includes(code)) return "Малооблачно";
  if (code === 3) return "Облачно";
  if ([45, 48].includes(code)) return "Туман";
  if ([51, 53, 55].includes(code)) return "Морось";
  if ([61, 63, 65, 80, 81, 82].includes(code)) return "Дождь";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Снег";
  if ([95, 96, 99].includes(code)) return "Гроза";
  return "Неизвестно";
};